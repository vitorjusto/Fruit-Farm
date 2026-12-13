import { gameManager } from "../../../App"

export function DogBranchUpgradeBehaviorClick(dogManager, clickValue)
{
	var branchUpgradeId = dogManager.DogData.BranchUpgradeId

	if(branchUpgradeId == 8)//More Handful: There is a 0.1% chance of getting random items per click
	{
		var rng = Math.random() * 100

		if(rng < 0.1)
		{
			rng = Math.floor(Math.random() * 7)
			if(rng == 0)
				gameManager.ItemManager.BirdFoodCount += 1
			else if(rng == 1)
				gameManager.ItemManager.ButterflyCount += 1
			else if(rng == 2)
				gameManager.ItemManager.CoffeCount += 1
			else if(rng == 3)
				gameManager.ItemManager.DogToyCount += 1
			else if(rng == 4)
				gameManager.ItemManager.FertilizerCount += 1
			else if(rng == 5)
				gameManager.ItemManager.HoneyCount += 1
			else if(rng == 6)
				gameManager.ItemManager.ManureCount += 1
			
		}

	}else if(branchUpgradeId == 9)//More Ecofriendly: There is a 10% chance of getting random normal seeds per click.
	{

		var rng = Math.random() * 100

		if(rng < 10)
		{
			rng = Math.floor(Math.random() * 4)

			if(rng == 0)
				gameManager.seedManager.AddGreenSeed(1)
			else if(rng == 1)
				gameManager.seedManager.AddOrangeSeed(1)
			else if(rng == 2)
				gameManager.seedManager.AddBlueSeed(1)
			else if(rng == 3)
				gameManager.seedManager.AddPinkSeed(1)
		}		
	}
	else if(branchUpgradeId == 10)//More Helpful: There is a 2% chance of getting 10 times more money in a single click.
	{
		var rng = Math.random() * 100

		if(rng < 2)
			clickValue *= 2
	}

	return clickValue
}