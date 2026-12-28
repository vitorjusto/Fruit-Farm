import { gameManager } from '../../../App'
import { useState } from 'react'
import Fruit from './Fruit'
import FruitData from './FruitData'
import Vector2 from '../../Shareds/ValueObjects/Vector2'
import {ChangeFruitBranchUpgrade, GetBranchUpgradeCollection} from '../../BranchUpgrade/Functions/FruitBranchUpgrade'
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
	Description = ''
	SellingPrice = 2
	UpgradePrice = 10
	FruitId = 0
	
	Period = -1
	Season = -1

	onBranchUpdatedEvent = () => {}

	constructor(context, canvas, fruitName, level, description, sellingPriceBase, upgradePriceBase, cooldownBase, fruitId, period, season)
	{
		this.context = context
		this.canvas = canvas

		this.FruitName = fruitName
		this.FruitData = new FruitData(fruitId, level)

		this.CooldownBase = cooldownBase
		this.Description = description
		this.SellingPriceBase = sellingPriceBase
		this.FruitId = fruitId
		this.UpgradePriceBase = upgradePriceBase

		this.UpdateFruitsStats()
		this.SpawnCooldown = this.MaxSpawnCooldown

		this.Period = period
		this.Season = season

		this.FruitsHarvestedBuffer = []
	}

	LoadData(fruitData)
	{
		this.FruitData = Object.assign(new FruitData(), fruitData)
		this.UpdateFruitsStats()
	}

	GetSpawnTimer()
	{
		var result = this.MaxSpawnCooldown / gameManager.treeManager.GetFruitSpawnModifier()
		if(this.IsRegularFruit())//No good condition
		return result

		if(this.Period != -1 && this.Period != gameManager.PrestigeManager.PrestigeData.CurrentPeriod )//bad period
			result *= 4
		if(this.Season != -1 && this.Season != gameManager.PrestigeManager.PrestigeData.CurrentSeason )//bad season
			result *= 4

		if(this.Period == gameManager.PrestigeManager.PrestigeData.CurrentPeriod && this.Season == gameManager.PrestigeManager.PrestigeData.CurrentSeason)//Double good condition
			result /= 2

		return gameManager.treeManager.TreeData.NerfSeasonalFruits? result * 3: result;
	}

	IsRegularFruit()
	{
		return this.Period == -1 && this.Season == -1
	}

	Update(deltaTime)
	{
		if(this.FruitData.Level == 0)
			return;

		this.FruitsHarvestedBuffer = []

		this.SpawnCooldown -= deltaTime * (this.FruitData.FertilizerCooldown > 0? 3: 1);

		if(this.SpawnCooldown <= 0)
		{
			this.SpawnCooldown += this.GetSpawnTimer();

			if((gameManager.treeManager.TreeData.Size / this.FruitData.Size) > this.FruitsSpawned.length)
				this.FruitsSpawned.push(new Fruit(this.context, 
										  this.MinSpawnPosition.X + (Math.random() * this.TreeSize.X), 
										  this.MinSpawnPosition.Y + (Math.random() * this.TreeSize.Y),
											this.FruitName))
		}

		this.FruitsSpawned.forEach(element => {
			element.DrawFruit(this.FruitData.BranchUpgradeId)
		});

		if(this.IsFertilizerActive())
			this.FruitData.FertilizerCooldown -= deltaTime;

		if(this.IsHoneyActive())
			this.FruitData.HoneyCooldown -= deltaTime;
	}

	GetSellingPrice()
	{
		var fruitPrice = this.SellingPrice * gameManager.PrestigeManager.GetFruitValuePrestigeModifier() * gameManager.treeManager.TreeData.SellingPriceModifier  * (this.FruitData.HoneyCooldown > 0? 3: 1);
		return SellingPriceBranchUpgradeModifier(fruitPrice)
	}

	GetUpgradePrice()
	{
		return this.UpgradePrice * gameManager.treeManager.TreeData.UpgradePriceModifier
	}

	HarvestFruits()
	{
		var sellingPrice = this.GetSellingPrice()
		var total = this.FruitsSpawned.length * sellingPrice
		gameManager.PrestigeManager.AddFruitSellCount(this.FruitsSpawned.length)

		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.CollectFruit, 0, this.FruitsSpawned.length))
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.CollectEspecificFruit, this.FruitId, this.FruitsSpawned.length))

		gameManager.StatisticsManager.GlobalStats.FruitSold(total, this.FruitsSpawned.length)
		gameManager.StatisticsManager.FruitsStats.AddFruitCollected(this.FruitName, this.FruitData.BranchUpgradeId, total, this.FruitsSpawned.length)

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
		gameManager.StatisticsManager.FruitsStats.AddFruitCollected(this.FruitName, this.FruitData.BranchUpgradeId, sellingPrice, 1)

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

		this.FruitData.Level += 1
		this.UpdateFruitsStats()
		
		if(this.FruitData.Level == 10)
			gameManager.fruitManager.UnlockFruit(this.FruitId + 1)

		if(this.FruitData.Level == 25)
			this.FruitData.AvailableBranchUpgrade = GetBranchUpgradeCollection(this.FruitData.BranchUpgradeId)
	}

	UpdateFruitsStats()
	{
		this.UpgradePrice = this.UpgradePriceBase * this.FruitData.UpgradePriceModifier * (1.1 ** this.FruitData.Level)
		this.SellingPrice = this.SellingPriceBase * this.FruitData.SellingPriceModifier * this.FruitData.Level
		this.MaxSpawnCooldown = this.CooldownBase * this.FruitData.CooldownModifier * (0.98 ** this.FruitData.Level)
	}

	GetNextSpawnCooldown()
	{
		return this.CooldownBase * this.FruitData.CooldownModifier * (0.98 ** (this.FruitData.Level+ 1))
	}

	GetNextSellingPrice()
	{
		var fruitPrice = (this.SellingPriceBase * this.FruitData.SellingPriceModifier * (this.FruitData.Level+ 1)) * gameManager.treeManager.TreeData.SellingPriceModifier
		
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
		this.FruitData.FertilizerCooldown = 14400//4 hours
	}

	IsFertilizerActive()
	{
		return this.FruitData.FertilizerCooldown > 0;
	}

	ActivateHoney()
	{
		this.FruitData.HoneyCooldown = 10800;//3 hours
	}

	IsHoneyActive()
	{
		return this.FruitData.HoneyCooldown > 0;
	}
}