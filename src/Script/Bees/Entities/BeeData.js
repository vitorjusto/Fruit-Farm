
export default class BeeData
{

	UpgradePriceBase = 10
	UpgradePriceModifier = 1
	MaxCooldownBase = 2
	CooldownModifier = 1
	SpeedBase = 400//in px/s
	SpeedModifier = 1
	BeesAmount = 1
	FruitPriceModifier = 1
	FruitCollectingTime = 2//in Hours
	FlowerCollectingTime = 2//in Hours
	FlowerCollectingBonus = 1

	//Average production, measured by BeeProduction
	FruitsPerSecond = 0
	FruitsMoneyPerSecond = 0

	Level = 0

	BranchUpgradeId = 1
	BranchUpgrade = null

	CoffeeExpireDate = new Date(0)
}