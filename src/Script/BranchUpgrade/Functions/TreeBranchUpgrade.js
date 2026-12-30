import BranchUpgradeCollection from '../Entities/BranchUpgradeCollection'
import BranchUpgrade from '../Entities/BranchUpgrade'
import { gameManager } from '../../../App';
export function ChangeTreeBranchUpgrade(treeManager, id)
{
	treeManager.TreeData.BranchUpgradeId = id
	treeManager.TreeData.BranchUpgrade = null;
	gameManager.StatisticsManager.GlobalStats.TotalTreeBranchUpgrades += 1

	var flowerManagerData = gameManager.flowerManager.FlowerManagerData

	//* Gen 1
	if(id == 2)//More Tall
	{
		treeManager.TreeData.Size += 200
		treeManager.TreeData.SeasonalCooldownModifier *= 3
	}else if(id == 3)//More Stronger
	{
		treeManager.TreeData.SellingPriceModifier *= 1.5
		treeManager.TreeData.UpgradePriceModifier *= 1.5
	}else if(id == 4)//More Colorful
	{
		flowerManagerData.MaxFlowers += 2
		treeManager.TreeData.FruitSpawnModifier /= 1.2
	}

	//* Gen 2
	//* Id: 2 (More Nests is handled in the branch behavior function)
	if(id == 6)//More Taller
	{
		treeManager.TreeData.Size += 400
		treeManager.TreeData.SeasonalCooldownModifier *= 2
	}else if(id == 7)//More Open
	{
		flowerManagerData.MaxFlowers += 2
	}

	//* Gen 2
	//* Id: 3
	if(id == 8)//More Flowers
	{
		flowerManagerData.MaxFlowers += 4
		flowerManagerData.MoneyModifier *= 0.9
	}else if(id == 9)//More Profit
	{
		ApplyMoreProfit(treeManager)
	}else if(id == 10)//More Affordable
	{
		flowerManagerData.PurchasePriceModifier *= 0.5
	}

	//* Gen 2
	//* Id: 4
	if(id == 11)//More Trades
	{
		treeManager.TreeData.MissionRewardModifier *= 2
	}else if(id == 12)//More Missions
	{
		treeManager.TreeData.ExtraMissions += 3
		gameManager.MissionManager.UpdateMissionsAmount()
	}else if(id == 13)//More Engaging
	{
		treeManager.TreeData.Size = Math.floor(treeManager.TreeData.Size / 2)
		treeManager.TreeData.FruitSpawnModifier *= 3
	}

	ValidateLevelBranch(treeManager)
}

// * Slightly increases the profit of everything (fruits, flowers, dog and birds), and also the upgrade price
function ApplyMoreProfit(treeManager)
{
	const profit = 1.2
	const upgradePrice = 1.2

	treeManager.TreeData.SellingPriceModifier *= profit
	treeManager.TreeData.UpgradePriceModifier *= upgradePrice
	treeManager.TreeData.UpgradePrice *= upgradePrice

	gameManager.flowerManager.FlowerManagerData.MoneyModifier *= profit
	gameManager.flowerManager.FlowerManagerData.UpgradePriceModifier *= upgradePrice
	gameManager.flowerManager.UpdateData()

	gameManager.DogManager.DogData.ClickValueBase *= profit
	gameManager.DogManager.DogData.UpgradePriceBase *= upgradePrice
	gameManager.DogManager.UpdateData()

	gameManager.BirdManager.BirdData.MoneyMultiplier *= profit
	gameManager.BirdManager.BirdData.BaseUpgradePrice *= upgradePrice
	gameManager.BirdManager.UpdateData()

	//The bees profit comes from the fruits
	gameManager.BeeManager.BeeData.UpgradePriceModifier *= upgradePrice
	gameManager.BeeManager.UpdateData()
}

function ValidateLevelBranch(treeManager)
{
	if(treeManager.TreeData.BranchUpgradeId <= 4 && treeManager.TreeData.Level >= 50)
		treeManager.TreeData.BranchUpgrade = GetBranchUpgradeCollection(treeManager.TreeData.BranchUpgradeId)
}

export function GetBranchUpgradeCollection(id)
{
	if(id == 1)
		return new BranchUpgradeCollection(
								new BranchUpgrade(2, "More Tall", "The space for fruits is increased; however, Seasonal fruits will spawn less."),
								new BranchUpgrade(3, "More Stronger", "The price of fruit-based upgrades increases, and the selling price of all fruits also increases."),
								new BranchUpgrade(4, "More Colorful", "Increases the available spaces for flowers, and slightly increases the time it takes for fruits to appear."),
							)

	// * Gen 2
	if(id == 2)
		return new BranchUpgradeCollection(
								new BranchUpgrade(5, "More Nests", "Birds land on the tree and stay there for a while."),
								new BranchUpgrade(6, "More Taller", "The space for fruits is increased even more; however, Seasonal fruits will spawn even less."),
								new BranchUpgrade(7, "More Open", "Increases the available spaces for flowers."),
							)
	if(id == 3)
		return new BranchUpgradeCollection(
								new BranchUpgrade(8, "More Flowers", "Greatly increases the available spaces for flowers, but slightly decreases the money they generate."),
								new BranchUpgrade(9, "More Profit", "Slightly increases the profit of everything, but the upgrade prices also increase."),
								new BranchUpgrade(10, "More Affordable", "The purchase price of flowers decreases."),
							)
	if(id == 4)
		return new BranchUpgradeCollection(
								new BranchUpgrade(11, "More Trades", "Improves the mission rewards."),
								new BranchUpgrade(12, "More Missions", "Gives you 3 more mission slots."),
								new BranchUpgrade(13, "More Engaging", "Less space for fruits, but they appear much faster."),
							)
}
