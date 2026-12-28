import BranchUpgradeCollection from '../Entities/BranchUpgradeCollection'
import BranchUpgrade from '../Entities/BranchUpgrade'
import { gameManager } from '../../../App';
export function ChangeTreeBranchUpgrade(treeManager, id)
{
	treeManager.TreeData.BranchUpgradeId = id
	treeManager.TreeData.BranchUpgrade = null;

	if(id == 2)//More Tall
	{
		treeManager.TreeData.Size += 200
		treeManager.TreeData.NerfSeasonalFruits = true
	}else if(id == 3)//More Stronger
	{
		treeManager.TreeData.SellingPriceModifier *= 1.5
		treeManager.TreeData.UpgradePriceModifier *= 1.5
	}else if(id == 4)//More Colorful
	{
		gameManager.flowerManager.FlowerManagerData.MaxFlowers += 2
		treeManager.TreeData.FruitSpawnModifier += 10
	}
}

export function GetBranchUpgradeCollection(id)
{
	if(id == 1)
		return new BranchUpgradeCollection(
								new BranchUpgrade(2, "More Tall", "The space for fruits is increased; however, Seasonal fruits will spawn less."),
								new BranchUpgrade(3, "More Stronger", "The price of fruit-based upgrades increases, and the selling price of all fruits also increases."),
								new BranchUpgrade(4, "More Colorful", "Increases the available spaces for flowers, and slightly increases the time it takes for fruits to appear."),
							)
}