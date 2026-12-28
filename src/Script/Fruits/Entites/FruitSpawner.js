import { gameManager } from '../../../App'
import { useState } from 'react'
import Fruit from './Fruit'
import Vector2 from '../../Shareds/ValueObjects/Vector2'
import {ChangeFruitBranchUpgrade, GetBranchUpgradeCollection} from '../../BranchUpgrade/Functions/FruitBranchUpgrade'
import {GetNextFruit} from '../Factories/FruitFactory'
import MissionAction from '../../Missions/Entities/MissionAction'
import { EMissionType } from '../../Missions/Enums/EMissionType'
import { EPeriod, ESeason } from '../Enums/FruitsEnums'
import {SellingPriceBranchUpgradeModifier } from '../Functions/FruitBranchUpgradeBehavior'
export default class FruitSpawner
{
	context;
	canvas;

	Fruit;
	SpawnCooldown = 0;
	MaxSpawnCooldown = 1; //In Seconds
	FruitsSpawned = [];

	MinSpawnPosition = new Vector2(200, 80)
	TreeSize = new Vector2(800, 300)

	FruitName = ''
	Level = 1
	Description = ''
	SellingPrice = 2
	UpgradePrice = 10
	AvailableBranchUpgrade = null;
	FruitId = 0
	BranchUpgradeId = 1
	Size = 1
	
	Period = -1
	Season = -1

	onBranchUpdatedEvent = () => {}

	constructor(context, canvas, fruitName, level, description, sellingPriceBase, upgradePriceBase, cooldownBase, fruitId, period, season)
	{
		this.context = context
		this.canvas = canvas

		this.FruitName = fruitName
		this.Level = level

		this.CooldownBase = cooldownBase
		this.MaxSpawnCooldown = this.CooldownBase * (0.98 ** this.Level)
		this.SpawnCooldown = this.MaxSpawnCooldown;
		this.Description = description
		this.SellingPriceBase = sellingPriceBase
		this.SellingPrice = this.SellingPriceBase * this.Level
		this.FruitId = fruitId
		this.UpgradePriceBase = upgradePriceBase

		this.UpgradePrice = this.UpgradePriceBase * (1.1 ** this.Level)

		this.Period = period
		this.Season = season

		this.FertilizerCooldown = 0;
		this.HoneyCooldown = 0;
		this.FruitsHarvestedBuffer = []
	}

	GetSpawnTimer()
	{
		var result = this.MaxSpawnCooldown / gameManager.treeManager.GetFruitSpawnModifier()
		if(this.IsRegularFruit())//No good condition
		return result

		if(this.Period != -1 && this.Period != gameManager.PrestigeManager.CurrentPeriod )//bad period
			result *= 4
		if(this.Season != -1 && this.Season != gameManager.PrestigeManager.CurrentSeason )//bad season
			result *= 4

		if(this.Period == gameManager.PrestigeManager.CurrentPeriod && this.Season == gameManager.PrestigeManager.CurrentSeason)//Double good condition
			result /= 2

		return gameManager.treeManager.NerfSeasonalFruits? result * 3: result;
	}

	IsRegularFruit()
	{
		return this.Period == -1 && this.Season == -1
	}

	Update(deltaTime)
	{
		if(this.Level == 0)
			return;

		this.FruitsHarvestedBuffer = []

		this.SpawnCooldown -= deltaTime * (this.FertilizerCooldown > 0? 3: 1);

		if(this.SpawnCooldown <= 0)
		{
			this.SpawnCooldown += this.GetSpawnTimer();

			if((gameManager.treeManager.Size / this.Size) > this.FruitsSpawned.length)
				this.FruitsSpawned.push(new Fruit(this.context, 
										  this.MinSpawnPosition.X + (Math.random() * this.TreeSize.X), 
										  this.MinSpawnPosition.Y + (Math.random() * this.TreeSize.Y),
											this.FruitName))
		}

		this.FruitsSpawned.forEach(element => {
			element.DrawFruit(this.BranchUpgradeId)
		});

		if(this.IsFertilizerActive())
			this.FertilizerCooldown -= deltaTime;

		if(this.IsHoneyActive())
			this.HoneyCooldown -= deltaTime;
	}

	GetSellingPrice()
	{
		var fruitPrice = this.SellingPrice * gameManager.PrestigeManager.GetFruitValuePrestigeModifier() * gameManager.treeManager.SellingPriceModifier  * (this.HoneyCooldown > 0? 3: 1);
		return SellingPriceBranchUpgradeModifier(fruitPrice)
	}

	GetUpgradePrice()
	{
		return this.UpgradePrice * gameManager.treeManager.UpgradePriceModifier
	}

	HarvestFruits()
	{
		var sellingPrice = this.GetSellingPrice()
		var total = this.FruitsSpawned.length * sellingPrice
		gameManager.PrestigeManager.AddFruitSellCount(this.FruitsSpawned.length)

		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.CollectFruit, 0, this.FruitsSpawned.length))
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.CollectEspecificFruit, this.FruitId, this.FruitsSpawned.length))

		gameManager.StatisticsManager.GlobalStats.FruitSold(total, this.FruitsSpawned.length)
		gameManager.StatisticsManager.FruitsStats.AddFruitCollected(this.FruitName, this.BranchUpgradeId, total, this.FruitsSpawned.length)

		this.FruitsSpawned.forEach(fruit => gameManager.RewardPopupManager.ShowMoney(fruit.X, fruit.Y, sellingPrice))

		this.FruitsHarvestedBuffer = this.FruitsSpawned
		this.FruitsSpawned = []

		return total
	}

	GetAvailableFruits()
	{
		return this.FruitsSpawned.filter(fruit => !fruit.IsTargeted)
	}

	// * Returns the money received
	CollectFruit(fruit, priceModifier = 1)
	{
		if(!this.FruitsSpawned.includes(fruit))//Already harvested by the player
			return 0;

		var sellingPrice = this.GetSellingPrice() * priceModifier

		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.CollectFruit, 0, 1))
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.CollectEspecificFruit, this.FruitId, 1))
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.FruitCollectedByBees, 0, 1))

		gameManager.StatisticsManager.GlobalStats.FruitsCollectedByBees += 1
		gameManager.StatisticsManager.GlobalStats.FruitSold(sellingPrice, 1)
		gameManager.StatisticsManager.FruitsStats.AddFruitCollected(this.FruitName, this.BranchUpgradeId, sellingPrice, 1)

		this.FruitsSpawned = this.FruitsSpawned.filter(x => x != fruit)
		gameManager.AddMoney(sellingPrice)
		gameManager.PrestigeManager.AddFruitSellCount(1)

		return sellingPrice
	}

	UpgradeFruit()
	{
		if(gameManager.money < this.GetUpgradePrice())
			return;

		gameManager.AddMoney(-this.GetUpgradePrice())

		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.UpgradeAllFruit, 0, 1))
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.UpgradeFruit, this.FruitId, 1))

		gameManager.StatisticsManager.GlobalStats.TotalFruitsUpgrades += 1

		this.Level += 1
		this.UpdateFruitsStats()
		
		if(this.Level == 10)
			gameManager.fruitManager.FruitsSpawners.push(GetNextFruit(this.FruitId, this.context, this.canvas))

		if(this.Level == 25)
			this.AvailableBranchUpgrade = GetBranchUpgradeCollection(this.BranchUpgradeId)
	}

	UpdateFruitsStats()
	{
		this.UpgradePrice = this.UpgradePriceBase * (1.1 ** this.Level)
		this.SellingPrice = this.SellingPriceBase * this.Level
		this.MaxSpawnCooldown = this.CooldownBase * (0.98 ** this.Level)
	}

	GetNextSpawnCooldown()
	{
		return this.CooldownBase * (0.98 ** (this.Level+ 1))
	}

	GetNextSellingPrice()
	{
		var fruitPrice = (this.SellingPriceBase * (this.Level+ 1)) * gameManager.treeManager.SellingPriceModifier
		
		return SellingPriceBranchUpgradeModifier(fruitPrice)
	}

	UpdateBranchUpgrade(id)
	{
		gameManager.StatisticsManager.GlobalStats.TotalFruitsBranchUpgrades += 1
		ChangeFruitBranchUpgrade(this, id)
		this.onBranchUpdatedEvent()
	}

	ActivateFertilizer()
	{
		this.FertilizerCooldown = 14400//4 hours
	}

	IsFertilizerActive()
	{
		return this.FertilizerCooldown > 0;
	}

	ActivateHoney()
	{
		this.HoneyCooldown = 10800;//3 hours
	}

	IsHoneyActive()
	{
		return this.HoneyCooldown > 0;
	}
}