import { gameManager } from '../../App'
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/BeeBranchUpgrade'
import BeeCoffee from '../Bees/Entities/BeeCoffee'
import BeeData from '../Bees/Entities/BeeData'
import { BeeBranchUpgradeBehaviorCollect } from '../Bees/Functions/BeeBranchUpgradeBehavior'
export default class BeeManager
{
	BranchUpgrade = null

	Cooldown = 0
	MaxCooldown = 2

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
		if(this.BeeData.Level == 0)
			return

		if(!this.ImageLoaded)
			return

		this.context.drawImage(this.image, 460, 350, 128, 128)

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
		for (let i = 0; i < gameManager.PrestigeManager.GetBeesPrestigeModifier() * this.BeeData.BeesAmount; i++)
		{
			gameManager.StatisticsManager.GlobalStats.FruitsCollectedByBees += 1
			gameManager.fruitManager.FruitsSpawners.toSorted(function(x, y) {return x.FruitsSpawned.length - y.FruitsSpawned.length }).toReversed()[0].CollectFruit(this.BeeData.FruitPriceModifier)
		}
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
	}

	Reset()
	{
		this.BeeData = new BeeData()
		this.Cooldown = 0
		this.UpdateData()
	}
}