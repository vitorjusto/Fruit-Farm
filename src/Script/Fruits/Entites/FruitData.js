export default class FruitData
{
	FruitId
	Level

	BranchUpgradeId = 1
	AvailableBranchUpgrade = null

	SellingPriceModifier = 1
	UpgradePriceModifier = 1
	CooldownModifier = 1
	Size = 1

	FertilizerCooldown = 0//in Seconds
	HoneyCooldown = 0//in Seconds

	FruitsAmount = 0//Fruits on the tree, updated only when the game is saved

	constructor(fruitId, level)
	{
		this.FruitId = fruitId
		this.Level = level
	}
}
