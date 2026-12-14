import BeeData from "../Bees/Entities/BeeData"
import BirdData from "../Birds/Entities/BirdData.Js"
import DogData from "../Dog/Entity/DogData"
import { FlowerData } from "../Flowers/Entities/FlowerData"

export class SaveData
{
	constructor()
	{
		this.DogData = new DogData()
		this.BeeData = new BeeData()
		this.BirdData = new BirdData()
		this.ItemsData = new ItemsSaveData
		this.SeedData = new SeedsSaveData
		this.SaveDate = new Date()
		this.Flowers = new FlowerData()
		
		this.AutoSave = true
		this.SaveInterval = 1000
	}

	DogData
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