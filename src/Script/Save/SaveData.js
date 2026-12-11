import BirdData from "../Birds/Entities/BirdData.Js"

export class SaveData
{
	constructor()
	{
		this.DogData = new DogSaveData
		this.BeeData = new BeeSaveData
		this.BirdData = new BirdData()
		this.ItemsData = new ItemsSaveData
		this.SeedData = new SeedsSaveData
		this.SaveDate = new Date()

		this.AutoSave = true
		this.SaveInterval = 1000
	}

	DogData
}

export class DogSaveData
{
	constructor()
	{
	}

	DogToyExpireDate;
	Level;
	BranchUpgrade;
}

export class BeeSaveData
{
	constructor()
	{
	}

	CoffeExpireDate
	Level;
	BranchUpgrade;
	BranchUpgradeId;
}

export class ItemsSaveData
{
	constructor()
	{
	}

	BirdFoodCount;
	ButterflyCount;
	CoffeCount;
	DogToyCount;
	FertilizerCount;
	HoneyCount;
	ManureCount;
}

export class SeedsSaveData
{
	constructor()
	{
	}

	GreenSeed
	OrangeSeed
	BlueSeed
	PinkSeed
	GoldSeed
	RareSeed
}