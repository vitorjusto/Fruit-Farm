import { gameManager } from '../../App'
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/BeeBranchUpgrade'
import BeeCoffee from '../Bees/Entities/BeeCoffee'
export default class BeeManager
{
	BranchUpgrade = null

	Cooldown = 0
	MaxCooldown = 2

	UpgradePriceBase = 10
	MaxCooldownBase = 2
	CooldownModifier = 1
	constructor(context, canvas)
	{
		this.context = context
		this.canvas = canvas

		this.BeeCoffee = new BeeCoffee(this)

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
		if(this.Level == 0)
			return

		if(!this.ImageLoaded)
			return

		this.context.drawImage(this.image, 460, 350, 128, 128)

		this.Cooldown += deltaTime * this.BeeCoffee.GetMultiplier() * this.CooldownModifier

		if(this.Cooldown >= this.MaxCooldown)
		{
			this.Cooldown = 0
			this.CollectFruit()
		}
	}

	CollectFruit()
	{
		for (let i = 0; i < gameManager.PrestigeManager.GetBeesPrestigeModifier(); i++)
		{
			gameManager.StatisticsManager.GlobalStats.FruitsCollectedByBees += 1
			gameManager.fruitManager.FruitsSpawners.toSorted(function(x, y) {return x.FruitsSpawned.length - y.FruitsSpawned.length }).toReversed()[0].CollectFruit()
		}
	}

	Upgrade()
	{
		if(gameManager.money < this.UpgradePrice)
			return

		gameManager.StatisticsManager.GlobalStats.TotalBeesUpgrades += 1
		gameManager.setMoney(gameManager.money - this.UpgradePrice)

		this.Level += 1
		this.UpdateData()

		if(this.Level == 25)
			this.BranchUpgrade = GetBranchUpgradeCollection(this.BranchUpgradeId)
		else if(this.Level == 50)
			this.BranchUpgrade = GetBranchUpgradeCollection(this.BranchUpgradeId)
	}

	UpdateData()
	{
		this.UpgradePrice = this.UpgradePriceBase + this.Level
		this.MaxCooldown = this.MaxCooldownBase - (this.Level * 0.01)
	}

	Reset()
	{
		this.Level = 0

		this.BranchUpgradeId = 1
		this.BranchUpgrade = null

		this.Cooldown = 0
		this.UpdateData()
	}
}