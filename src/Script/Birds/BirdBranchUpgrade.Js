import { gameManager } from "../../App";

export default class BirdBranchUpgrade
{
	IsImprisoned = false
	IsPowered = false;
	
	RewardTable;
	SeedMultiplier = 1;
	MoneyMultiplier = 1;

	constructor()
	{
		this.RewardTable = [
			new BirdReward(ERewardTableID.GreenSeed, 20, () => gameManager.seedManager.AddGreenSeed(this.SeedMultiplier)),
			new BirdReward(ERewardTableID.OrangeSeed, 20, () => gameManager.seedManager.AddOrangeSeed(this.SeedMultiplier)),
			new BirdReward(ERewardTableID.BlueSeed, 20, () => gameManager.seedManager.AddBlueSeed(this.SeedMultiplier)),
			new BirdReward(ERewardTableID.PinkSeed, 20, () => gameManager.seedManager.AddPinkSeed(this.SeedMultiplier)),
			new BirdReward(ERewardTableID.GoldSeed, 13, () => gameManager.seedManager.AddGoldSeed(this.SeedMultiplier)),
			new BirdReward(ERewardTableID.RareSeed, 7, () => gameManager.seedManager.AddRareSeed(this.SeedMultiplier)),
			new BirdReward(ERewardTableID.Money, 30, () => gameManager.AddMoney(1000 * this.MoneyMultiplier)),
		]
	}
}

export class BirdReward
{
	Chance
	OnReward

	constructor(id, chance, onReward)
	{
		this.id = id
		this.Chance = chance
		this.OnReward = onReward
	}
}

export const ERewardTableID = 
{
	GreenSeed: 1,
	OrangeSeed: 2,
	BlueSeed: 3,
	PinkSeed: 4,
	GoldSeed: 5,
	RareSeed: 6,
	Money: 7,
}