
export class SaveData
{
	constructor()
	{
		this.DogData = new DogSaveData
		this.BeeData = new BeeSaveData
		this.BirdData = new BirdSaveData
		this.SaveDate = new Date()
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

export class BirdSaveData
{
	constructor()
	{
	}

	BirdFoodTimer;
	Level;
	BranchUpgrade;
	BranchUpgradeId;
}