import { gameManager } from "../../../App";
import { ERewardTableID } from "../Enums/BirdEnums";

const POPUP_HEIGHT = 32

const SEED_IMAGES = {
	[ERewardTableID.GreenSeed]: `/assets/Seeds/GreenSeed.png`,
	[ERewardTableID.OrangeSeed]: `/assets/Seeds/OrangeSeed.png`,
	[ERewardTableID.BlueSeed]: `/assets/Seeds/BlueSeed.png`,
	[ERewardTableID.PinkSeed]: `/assets/Seeds/PinkSeed.png`,
	[ERewardTableID.GoldSeed]: `/assets/Seeds/GoldSeed.png`,
	[ERewardTableID.RareSeed]: `/assets/Seeds/RareSeed.png`,
}

// * Rewards of the same type are added together, so each type is given and shown only once
export function GiveBirdRewards(bird)
{
	const rewards = new Map()

	for (let index = 0; index < bird.SeedAmount; index++) 
	{
		const rewardId = GetRandomRewardId()
		rewards.set(rewardId, (rewards.get(rewardId) ?? 0) + GetRewardAmount(rewardId))
	}

	let popupY = bird.Y

	for (const [rewardId, amount] of rewards) 
	{
		ApplyReward(rewardId, amount)
		ShowReward(rewardId, amount, bird.X, popupY)
		popupY += POPUP_HEIGHT
	}
}

function GetRandomRewardId()
{
	const rewardTable = gameManager.BirdManager.BirdData.RewardTable

	let sum = 0
	rewardTable.forEach(n => (sum += n.Chance));

	var rng = Math.random() * sum;
	var currentNumber = 0;

	for (const item of rewardTable) 
	{
		currentNumber += item.Chance
			
		if(currentNumber > rng)
			return item.id
	}
}

function GetRewardAmount(rewardId)
{
	const birdData = gameManager.BirdManager.BirdData

	if(rewardId == ERewardTableID.Money)
		return 1000 * birdData.MoneyMultiplier * birdData.Level

	return birdData.SeedMultiplier
}

function ShowReward(rewardId, amount, x, y)
{
	if(rewardId == ERewardTableID.Money)
		gameManager.RewardPopupManager.ShowMoney(x, y, amount)
	else
		gameManager.RewardPopupManager.ShowSeed(x, y, amount, SEED_IMAGES[rewardId])
}

function ApplyReward(rewardId, amount)
{
	switch (rewardId) 
	{
		case ERewardTableID.GreenSeed:
			gameManager.seedManager.AddGreenSeed(amount);
			break;

		case ERewardTableID.OrangeSeed:
			gameManager.seedManager.AddOrangeSeed(amount);
			break;

		case ERewardTableID.BlueSeed:
			gameManager.seedManager.AddBlueSeed(amount);
			break;

		case ERewardTableID.PinkSeed:
			gameManager.seedManager.AddPinkSeed(amount);
			break;

		case ERewardTableID.GoldSeed:
			gameManager.seedManager.AddGoldSeed(amount);
			break;

		case ERewardTableID.RareSeed:
			gameManager.seedManager.AddRareSeed(amount);
			break;

		case ERewardTableID.Money:
			gameManager.AddMoney(amount);
			break;

		default:
			console.warn(`unknow reward: ${rewardId}`);
			break;
	}
}
