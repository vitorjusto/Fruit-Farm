import { gameManager } from "../../../App";
import { ERewardTableID } from "../Enums/BirdEnums";

export function GiveBirdReward()
{
	let sum = 0
	gameManager.BirdManager.BirdData.RewardTable.forEach(n => (sum += n.Chance));

	var rng = Math.random() * sum;
	var currentNumber = 0;

	for (const item of gameManager.BirdManager.BirdData.RewardTable) 
	{
		currentNumber += item.Chance
			
		if(currentNumber > rng)
		{
			ApplyReward(item.id)
			break;
		}
	}

}

function ApplyReward(rewardId)
{
	switch (rewardId) 
	{
		case ERewardTableID.GreenSeed:
			gameManager.seedManager.AddGreenSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
			break;

		case ERewardTableID.OrangeSeed:
			gameManager.seedManager.AddOrangeSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
			break;

		case ERewardTableID.BlueSeed:
			gameManager.seedManager.AddBlueSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
			break;

		case ERewardTableID.PinkSeed:
			gameManager.seedManager.AddPinkSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
			break;

		case ERewardTableID.GoldSeed:
			gameManager.seedManager.AddGoldSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
			break;

		case ERewardTableID.RareSeed:
			gameManager.seedManager.AddRareSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
			break;

		case ERewardTableID.Money:
			gameManager.AddMoney(1000 * gameManager.BirdManager.BirdData.MoneyMultiplier * gameManager.BirdManager.BirdData.Level);
			break;

		default:
			console.warn(`unknow reward: ${rewardId}`);
			break;
		}	
	}