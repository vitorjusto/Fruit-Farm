import { gameManager } from "../../App";
import { EPeriod, ESeason } from "../Fruits/Enums/FruitsEnums";

export default class PrestigeManager
{
	CurrentSeason;
	CurrentPeriod;

	Diamonts = 100;
	FruitsSellCount = 0;
	MaxFruitSellCount = 100;
	SetUpdateAction = () => {}

	
	fruitValueDiamonts = 0
	flowerValueDiamonts = 0
	beesDiamonts = 0
	treeSpawnTimerDiamonts = 0

	GetFruitValuePrestigeModifier()
	{
		return 1 + this.fruitValueDiamonts
	}

	GetflowerValuePrestigeModifier()
	{
		return 1 + this.flowerValueDiamonts
	}

	GetBeesPrestigeModifier()
	{
		return 1 + this.beesDiamonts
	}

	GetTreeSpawnTimerPrestigeModifier()
	{
		return 1 + this.treeSpawnTimerDiamonts
	}

	constructor()
	{
		this.CurrentSeason = ESeason.Summer
		this.CurrentPeriod = EPeriod.Day

  		// document.documentElement.setAttribute('data-theme', "Summer")
	}

	AddFruitSellCount(amount)
	{
		this.FruitsSellCount+= amount;

		while(this.FruitsSellCount >= this.MaxFruitSellCount)
		{
			this.FruitsSellCount -= this.MaxFruitSellCount;
			this.Diamonts++;
		}

		// console.log("FruitsSellCount: " + this.FruitsSellCount + " Diamonts: " + this.Diamonts)
		this.SetUpdateAction()
	}

	ResetGame(FruitValue, FlowerValue, Bees, TreeSpawnTimer)
	{
		this.CurrentSeason += 1
		
		if(this.CurrentSeason > 3)
			this.CurrentSeason = 0;
		
		this.CurrentPeriod += 1;

		if(this.CurrentPeriod > 2)
			this.CurrentPeriod = 0;

		this.fruitValueDiamonts = FruitValue
		this.flowerValueDiamonts = FlowerValue
		this.beesDiamonts = Bees
		this.treeSpawnTimerDiamonts = TreeSpawnTimer

		gameManager.StatisticsManager.GlobalStats.PrestigeMade += 1

		console.log(this.fruitValueDiamonts)

		gameManager.fruitManager.Reset()
		gameManager.flowerManager.Reset()
		gameManager.DogManager.Reset()
		gameManager.BeeManager.Reset()
		gameManager.treeManager.Reset()
		gameManager.BirdManager.Reset()

		gameManager.Reset()

		if(this.CurrentSeason == ESeason.Summer)
  			document.documentElement.setAttribute('data-theme', "Summer")
		else if(this.CurrentSeason == ESeason.Fall)
  			document.documentElement.setAttribute('data-theme', "Fall")
		else if(this.CurrentSeason == ESeason.Winter)
  			document.documentElement.setAttribute('data-theme', "Winter")
		else if(this.CurrentSeason == ESeason.Spring)
  			document.documentElement.setAttribute('data-theme', "Spring")
	}
}