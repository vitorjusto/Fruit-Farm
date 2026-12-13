import { gameManager } from "../../../App";


export function SellingPriceBranchUpgradeModifier(fruitPrice)
{
	if(gameManager.DogManager.DogData.BranchUpgradeId == 11)
		fruitPrice += fruitPrice * (1.10 ** gameManager.DogManager.DogData.Level)

	return fruitPrice;
}