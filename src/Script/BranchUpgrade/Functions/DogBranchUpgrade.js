import BranchUpgradeCollection from '../Entities/BranchUpgradeCollection'
import BranchUpgrade from '../Entities/BranchUpgrade'

import { gameManager } from '../../../App';
export function ChangeDogBranchUpgrade(dogManager, id)
{
	dogManager.DogData.BranchUpgradeId = id
	dogManager.DogData.BranchUpgrade = null;

	//* Gen 1
	if(id == 2)//More Money
	{
		dogManager.DogData.ClickValueBase *= 3;
		dogManager.DogData.MaxCooldownBase *= 2;
	}else if(id == 3)//More Friendly
	{
		dogManager.DogData.ClickValueBase *= 2;
		dogManager.DogData.MaxClickAmountBase /= 1.5;
	}else if(id == 4)//More Helpful
	{
		dogManager.DogData.ClickValueBase *= 2;
		dogManager.DogData.MaxClickAmountBase *= 2;
		dogManager.DogData.UpgradePriceBase *= 3;
	}

	//* Gen 2
	//* Id More Money
	if(id == 5)//More Chill
	{
		dogManager.DogData.ClickValueBase /= 1.7;
		dogManager.DogData.MaxCooldownBase /= 1.5;
	}else if(id == 6)//More Friendly
	{
		dogManager.DogData.ClickValueBase *= 4;
		dogManager.DogData.MaxCooldownBase *= 3;
	}else if(id == 7)//More Helpful
	{
		dogManager.DogData.IsHunter = true;
	}

	//* Id Friendly (Already handled in branch behavior function)

	if(id == 12)//More Helpful
	{
		gameManager.flowerManager.FlowerManagerData.MaxFlowers += 2
	}else if(id == 13)//More Helpful
	{
		gameManager.BeeManager.BeeData.CooldownModifier *= 1.5
	}

	dogManager.UpdateData()
	ValidateLevelBranch(dogManager)
}
	
function ValidateLevelBranch(dogManager)
{
		
	if(dogManager.DogData.BranchUpgradeId <= 4 && dogManager.DogData.Level >= 50)
		dogManager.DogData.BranchUpgrade = GetBranchUpgradeCollection(dogManager.DogData.BranchUpgradeId)
}

export function GetBranchUpgradeCollection(id)
{
	if(id == 1)
		return new BranchUpgradeCollection(
								new BranchUpgrade(2, "More Money", "Triples the amount of money but doubles the cooldown per click"),
								new BranchUpgrade(3, "More Friendly", "The amount of money given increases, but the maximum click per cooldown decreases."),
								new BranchUpgrade(4, "More Worker", "It increases the amount of money given and the maximum amount per click, but the price for an upgrade also goes up."),
							)

	//* Gen 2
	
	if(id == 2)
		return new BranchUpgradeCollection(
								new BranchUpgrade(5, "More Chill", "Reduces the cooldown but slightly decreases the amount of money given."),
								new BranchUpgrade(6, "More Property", "Quadruples the amount of money but triples the cooldown per click."),
								new BranchUpgrade(7, "More Hunter", "While on cooldown, it can hunt birds."),
							)
	if(id == 3)
		return new BranchUpgradeCollection(
								new BranchUpgrade(8, "More Handful", "There is a 0.1% chance of getting random items per click."),
								new BranchUpgrade(9, "More Ecofriendly", "There is a 10% chance of getting random normal seeds per click."),
								new BranchUpgrade(10, "More Helpful", "There is a 2% chance of getting 10 times more money in a single click."),
							)
	if(id == 4)
		return new BranchUpgradeCollection(
								new BranchUpgrade(11, "More Entrepreneur", "Increases the price of the fruit based on the dog's level."),
								new BranchUpgrade(12, "More Gardener", "Increase flower space by 2"),
								new BranchUpgrade(13, "More Beekeeper", "Raise bees productivity by 50%"),
							)
}