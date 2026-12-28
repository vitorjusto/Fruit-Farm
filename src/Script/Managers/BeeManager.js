import { gameManager } from '../../App'
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/BeeBranchUpgrade'
import BeeCoffee from '../Bees/Entities/BeeCoffee'
import BeeData from '../Bees/Entities/BeeData'
import BeeProduction from '../Bees/Entities/BeeProduction'
import BeeSwarm from '../Bees/Entities/BeeSwarm'
import { BeeBranchUpgradeBehaviorCollect } from '../Bees/Functions/BeeBranchUpgradeBehavior'
import Vector2 from '../Shareds/ValueObjects/Vector2'
export default class BeeManager
{
	BeeData = new BeeData()

	Cooldown = 0
	MaxCooldown = 2

	constructor(context, canvas)
	{
		this.context = context
		this.canvas = canvas

		this.BeeCoffee = new BeeCoffee(this)

		this.X = 480
		this.Y = 390

		this.Reset()

		this.image = new Image()
		this.image.src = `/assets/Bees/honeycomb.png`
		this.image.onload = () => {
			this.ImageLoaded = true
		}
		this.image.onerror = (e) => {
			console.log(e)
		}
	}

	IsCoffeActivated()
	{
		return this.BeeCoffee.IsActivated()
	}

	ActivateCoffe()
	{
		this.BeeCoffee.Activate()
	}

	Update(deltaTime)
	{
		if(this.BeeData.Level == 0)
			return

		if(!this.ImageLoaded)
			return

		const sprite = this.GetSpritePosition()
		this.context.drawImage(this.image, sprite.X, sprite.Y, 32, 32, this.X, this.Y, 64, 64)

		this.BeeProduction.Update(deltaTime)

		this.Cooldown += deltaTime * this.BeeCoffee.GetMultiplier() * this.BeeData.CooldownModifier

		if(this.Cooldown >= this.MaxCooldown)
		{
			this.Cooldown = 0
			this.CollectFruit()
			BeeBranchUpgradeBehaviorCollect(this)
		}
	}

	CollectFruit()
	{
		const totalBees = gameManager.PrestigeManager.GetBeesPrestigeModifier() * this.BeeData.BeesAmount
	
		while(this.BeeSwarm.Bees.length < totalBees)
		{
			const spawner = gameManager.fruitManager.GetFullestSpawner()
			const fruit = spawner.GetAvailableFruits()[0]
		
			if(!fruit)
				return
		
			fruit.IsTargeted = true
			this.BeeSwarm.SendBee(fruit, () => this.DeliverFruit(spawner, fruit))
		}
	}

	DeliverFruit(spawner, fruit)
	{
		const price = spawner.CollectFruit(fruit, this.BeeData.FruitPriceModifier)

		if(price == 0)
			return

		this.BeeProduction.AddFruit(price)
		gameManager.RewardPopupManager.ShowMoney(fruit.X, fruit.Y, price)
	}

	GetSpritePosition()
	{
		const spriteId = this.BeeData.BranchUpgradeId - 1

		return new Vector2((spriteId % 4) * 32, Math.floor(spriteId / 4) * 32)
	}

	Upgrade()
	{
		if(gameManager.money < this.UpgradePrice)
			return

		gameManager.StatisticsManager.GlobalStats.TotalBeesUpgrades += 1
		gameManager.AddMoney(-this.UpgradePrice)

		this.BeeData.Level += 1
		this.UpdateData()

		if(this.BeeData.Level == 25)
			this.BeeData.BranchUpgrade = GetBranchUpgradeCollection(this.BeeData.BranchUpgradeId)
		else if(this.BeeData.Level == 50)
			this.BeeData.BranchUpgrade = GetBranchUpgradeCollection(this.BeeData.BranchUpgradeId)
	}

	UpdateData()
	{
		this.UpgradePrice = (this.BeeData.UpgradePriceBase + this.BeeData.Level) * this.BeeData.UpgradePriceModifier
		this.MaxCooldown = this.BeeData.MaxCooldownBase - (this.BeeData.Level * 0.01)
		this.BeeSwarm.Speed = this.GetSpeed(this.BeeData.Level)
	}

	GetSpeed(level)
	{
		return this.BeeData.SpeedBase * (1.01 ** level) * this.BeeData.SpeedModifier
	}

	Reset()
	{
		var coffeeExpireDate = this.BeeData.CoffeeExpireDate
		this.BeeData = new BeeData()
		this.BeeData.CoffeeExpireDate = coffeeExpireDate

		this.BeeSwarm = new BeeSwarm(this.context, this.X, this.Y)
		this.BeeProduction = new BeeProduction(this)
		this.Cooldown = 0
		this.UpdateData()
	}
}