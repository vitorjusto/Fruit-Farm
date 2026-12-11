import { gameManager } from "../../App";
import { ERewardTableID } from "./Enums/BirdEnums";

export default class BirdData
{
	IsImprisoned = false
	IsPowered = false;
	
	RewardTable;
	SeedMultiplier = 1;
	MoneyMultiplier = 1;

	Level = 1;
	BaseUpgradePrice = 1;
	BaseSeedsAmount = 2;
	BaseMaxCooldown = 100;
	SeedAmountModifier = 1;
	BirdHp = 1;
	SpeedModifier = 1;

	BranchUpgradeId = 1;
	BranchUpgrade;

	BirdFoodTimer = new Date(0);
	
	constructor()
	{
		this.RewardTable = [
			new BirdReward(ERewardTableID.GreenSeed, 20),
			new BirdReward(ERewardTableID.OrangeSeed, 20),
			new BirdReward(ERewardTableID.BlueSeed, 20),
			new BirdReward(ERewardTableID.PinkSeed, 20),
			new BirdReward(ERewardTableID.GoldSeed, 13),
			new BirdReward(ERewardTableID.RareSeed, 7),
			new BirdReward(ERewardTableID.Money, 30),
		]
	}
}

export class BirdReward
{
	Chance
	OnReward

	constructor(id, chance)
	{
		this.id = id
		this.Chance = chance
	}
}
