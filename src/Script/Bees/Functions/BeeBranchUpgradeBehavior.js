import { gameManager } from "../../../App"

export function BeeBranchUpgradeBehaviorCollect(beeManager)
{
	var branchUpgradeId = beeManager.BeeData.BranchUpgradeId

	if(branchUpgradeId == 8)//More Friendly: Automatically pets the dog
	{
		gameManager.AddMoney(gameManager.DogManager.PetDog())
	}else if(branchUpgradeId == 9)//More Aggressive: Knocks down birds
	{
		var birds = gameManager.BirdManager.Birds.filter(bird => !bird.queueDespawn)

		if(birds.length > 0)
			birds[Math.floor(Math.random() * birds.length)].Defeat()
	}
}
