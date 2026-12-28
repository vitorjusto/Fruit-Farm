import { gameManager } from "../../../App"

export function BeeBranchUpgradeBehaviorCollect(beeManager)
{
	var branchUpgradeId = beeManager.BeeData.BranchUpgradeId

	if(branchUpgradeId == 8)//More Friendly: Automatically pets the dog
	{
		var dogManager = gameManager.DogManager

		if(dogManager.CanPet())
			beeManager.BeeSwarm.SendBee(dogManager, () => gameManager.AddMoney(dogManager.PetDog()))
	}else if(branchUpgradeId == 9)//More Aggressive: Knocks down birds
	{
		var birds = gameManager.BirdManager.Birds.filter(bird => !bird.queueDespawn)

		if(birds.length > 0)
		{
			var bird = birds[Math.floor(Math.random() * birds.length)]
			beeManager.BeeSwarm.SendBee(bird, () => bird.Defeat())
		}
	}
}
