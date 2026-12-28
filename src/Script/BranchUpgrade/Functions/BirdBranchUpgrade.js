import BranchUpgradeCollection from '../Entities/BranchUpgradeCollection'
import BranchUpgrade from '../Entities/BranchUpgrade'
import { ERewardTableID } from '../../Birds/Enums/BirdEnums';

export function ChangeBirdBranchUpgrade(birdManager, id)
{
	birdManager.BirdData.BranchUpgradeId = id
	birdManager.BirdData.BranchUpgrade = null;

	if(id == 2)//More Fat
	{
		birdManager.BirdData.BirdHp = 6
		birdManager.BirdData.RewardAmountModifier *= 4
		birdManager.BirdData.SpeedModifier *= 0.5
	}else if(id == 3)//More Fast
	{
		birdManager.BirdData.SpeedModifier *= 3
		birdManager.BirdData.BaseMaxCooldown /= 2
		birdManager.BirdData.RewardAmountModifier *= 2
	}else if(id == 4)//More Rich
	{
		birdManager.BirdData.BaseMaxCooldown *= 3
		birdManager.BirdData.RewardAmountModifier *= 3
	}

	// * Gen 2
	// * Id: 2

	if(id == 5)//More Hungry
	{
		birdManager.BirdData.RewardAmountModifier *= 2
		birdManager.BirdData.BaseMaxCooldown *= 2
	}else if(id == 6)//More Faterer
	{
		birdManager.BirdData.BirdHp = 10
		birdManager.BirdData.RewardAmountModifier *= 3
		birdManager.BirdData.SpeedModifier *= 0.5
	}else if(id == 7)//More Imprisoned
	{
		birdManager.BirdData.BirdHp = 3
		birdManager.BirdData.IsImprisoned = true
	}

	// * Gen 2
	// * Id: 3

	if(id == 8)//More Seed
	{
		birdManager.BirdData.SeedMultiplier *= 2
	}else if(id == 9)//More Money
	{
		birdManager.BirdData.MoneyMultiplier *= 2
		for (const item of birdManager.BirdData.RewardTable) 
		{
			if(item == ERewardTableID.Money)
			{
				item.Chance *= 2
			}else
				item.Chance /= 2
		}
	}else if(id == 10)//More Power
	{
		birdManager.BirdData.IsPowered = true
	}

	// * Gen 2
	// * Id: 4
	if(id == 11)//More Gold
	{
		for (const item of birdManager.BirdData.RewardTable) 
		{
			if(item == ERewardTableID.GoldSeed)
			{
				item.Chance *= 3
			}else if(item != ERewardTableID.Money)
				item.Chance /= 3
		}
	}else if(id == 12)//More Variety
	{
		for (const item of birdManager.BirdData.RewardTable) 
		{
			if(item != ERewardTableID.Money)
				item.Chance = 30
		}
	}else if(id == 13)//More Season
	{
		birdManager.RewardAmountModifier *= 3
		for (const item of birdManager.BirdData.RewardTable) 
		{
			if(item == ERewardTableID.GreenSeed || item == ERewardTableID.OrangeSeed || item == ERewardTableID.BlueSeed || item == ERewardTableID.PinkSeed )
				item.Chance *= 4
			else
				item.Chance /= 3
		}
	}

	birdManager.UpdateData()
	ValidateLevelBranch(birdManager)
}

function ValidateLevelBranch(birdManager)
{
	
	if(birdManager.BirdData.BranchUpgradeId <= 4 && birdManager.BirdData.Level >= 50)
		birdManager.BirdData.BranchUpgrade = GetBranchUpgradeCollection(birdManager.BirdData.BranchUpgradeId)
}

export function GetBranchUpgradeCollection(id)
{
	if(id == 1)
		return new BranchUpgradeCollection(
								new BranchUpgrade(2, "More Fat", "Reduces speed and quadruples the reward. Requires 6 clicks to defeat."),
								new BranchUpgrade(3, "More Fast", "Reduces the bird's spawn cooldown but increases its speed and increases the reward."),
								new BranchUpgrade(4, "More Rich", "Increases spawn cooldown and gives more reward."),
							)
	
	// * Gen 2
	if(id == 2)
		return new BranchUpgradeCollection(
								new BranchUpgrade(5, "More Hungry", "Increases the reward and the cooldown time."),
								new BranchUpgrade(6, "More Faterer", "Reduces speed and triples the reward. Requires 10 clicks to defeat."),
								new BranchUpgrade(7, "More Imprisoned", "The bird splits into 3 upon defeat; you must kill the smaller birds to obtain the reward."),
							)
	if(id == 3)
		return new BranchUpgradeCollection(
								new BranchUpgrade(8, "More Seed", "Gives 2x the seeds"),
								new BranchUpgrade(9, "More Money", "Gives more money."),
								new BranchUpgrade(10, "More Power", "The collected fruits gives 5x more money when you kill the bird."),
							)
	if(id == 4)
		return new BranchUpgradeCollection(
								new BranchUpgrade(11, "More Gold", "Increases the reward of gold seeds and decreases the reward of other seeds"),
								new BranchUpgrade(12, "More Variety", "All seeds have the same spawn rate."),
								new BranchUpgrade(13, "More Season", "Increases the quantity of seasonal seeds and reward rate, while decreasing other types of seeds and money."),
							)
}