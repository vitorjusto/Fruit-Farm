import BranchUpgradeCollection from '../Entities/BranchUpgradeCollection'
import BranchUpgrade from '../Entities/BranchUpgrade'
import { gameManager } from '../../../App'

export function ChangeBeeBranchUpgrade(beesManager, id)
{
	beesManager.BeeData.BranchUpgradeId = id
	beesManager.BeeData.BranchUpgrade = null;
	gameManager.StatisticsManager.GlobalStats.TotalBeesBranchUpgrades += 1

	//* Gen 1
	if(id == 2)//More Bees
	{
		beesManager.BeeData.BeesAmount *= 3
		beesManager.BeeData.UpgradePriceModifier *= 2
	}else if(id == 3)//More Eficient
	{
		beesManager.BeeData.CooldownModifier *= 0.5
		beesManager.BeeData.FlowerCollectingTime *= 1.5
	}else if(id == 4)//More Workaholic
	{
		beesManager.BeeData.CooldownModifier *= 2
		beesManager.BeeData.FlowerCollectingTime *= 0.5
	}

	//* Gen 2
	//* Id: 2
	if(id == 5)//More TeamWork
	{
		beesManager.BeeData.FlowerCollectingTime *= 1.5
		beesManager.BeeData.FlowerCollectingBonus *= 1.5
	}else if(id == 6)//Beeses
	{
		beesManager.BeeData.BeesAmount *= 3
		beesManager.BeeData.UpgradePriceModifier *= 2
	}else if(id == 7)//More Layoff
	{
		beesManager.BeeData.BeesAmount = Math.floor(beesManager.BeeData.BeesAmount * 0.7)
		beesManager.BeeData.UpgradePriceModifier /= 4
	}

	//* Gen 2
	//* Id: 3 (Friendly and Aggressive actions are handled in the branch behavior function)
	if(id == 8)//More Friendly
	{
		beesManager.BeeData.CooldownModifier /= 1.25
	}else if(id == 9)//More Aggressive
	{
		beesManager.BeeData.CooldownModifier /= 1.5
		beesManager.BeeData.SpeedModifier *= 1.6
	}else if(id == 10)//More Happier
	{
		beesManager.BeeData.BeesAmount *= 2
		beesManager.BeeData.SpeedModifier *= 1.3
	}

	//* Gen 2
	//* Id: 4
	if(id == 11)//More Locked In
	{
		beesManager.BeeData.CooldownModifier *= 3
		beesManager.BeeData.FlowerCollectingTime = 0
	}else if(id == 12)//More Marketing
	{
		beesManager.BeeData.FruitPriceModifier *= 2
	}else if(id == 13)//More Organized
	{
		beesManager.BeeData.FlowerCollectingTime *= 1.25
		beesManager.BeeData.FlowerCollectingBonus *= 1.5
	}

	beesManager.UpdateData()
	ValidateLevelBranch(beesManager)
}

function ValidateLevelBranch(beesManager)
{
	if(beesManager.BeeData.BranchUpgradeId <= 4 && beesManager.BeeData.Level >= 50)
		beesManager.BeeData.BranchUpgrade = GetBranchUpgradeCollection(beesManager.BeeData.BranchUpgradeId)
}

export function GetBranchUpgradeCollection(id)
{
	if(id == 1)
		return new BranchUpgradeCollection(
								new BranchUpgrade(2, "More Bees", "Triples the number of bees but doubles the price Upgrade."),
								new BranchUpgrade(3, "More Eficient", "Bees collect fewer fruits, but the time spent obtaining flowers while out increases."),
								new BranchUpgrade(4, "More Workaholic", "the bees' cooldown is reduced, but the time spent harvesting flowers while you are away is also reduced."),
							)
	if(id == 2)
		return new BranchUpgradeCollection(
								new BranchUpgrade(5, "More TeamWork", "The time available to collect flowers while away is increased, with a 1.5x bonus."),
								new BranchUpgrade(6, "More Beeses", "Triples the number of bees but doubles the upgrade price"),
								new BranchUpgrade(7, "More Layoff", "Slightly reduces the number of bees, but the upgrade price is divided by 4."),
							)
	if(id == 3)
		return new BranchUpgradeCollection(
								new BranchUpgrade(8, "More Friendly", "Bees automatically pet the dog, but the cooldown for collecting fruits slightly increases."),
								new BranchUpgrade(9, "More Aggressive", "Bees fly faster and knock down birds, but the cooldown for collecting fruits increases."),
								new BranchUpgrade(10, "More Happier", "Bees fly faster and collect more fruit"),
							)
	if(id == 4)
		return new BranchUpgradeCollection(
								new BranchUpgrade(11, "More Locked In", "The cooldown decreases drastically, but flowers are not collected while you are away."),
								new BranchUpgrade(12, "More Marketing", "Fruits collected by bees have a higher selling price."),
								new BranchUpgrade(13, "More Organized", "The time it takes to collect flowers while you are away increases slightly, and the money collected by flowers while away receives a 1.5x bonus."),
							)
			
}