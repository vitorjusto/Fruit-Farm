import { gameManager } from "../../App";
import { ESeason } from "../Fruits/Enums/FruitsEnums";
import PrestigeData from "../Prestige/Entities/PrestigeData";

export default class PrestigeManager
{
	PrestigeData = new PrestigeData()
	MaxFruitSellCount = 100;
	SetUpdateAction = () => {}

	GetFruitValuePrestigeModifier()
	{
		return 1 + this.PrestigeData.fruitValueDiamonts
	}

	GetflowerValuePrestigeModifier()
	{
		return 1 + this.PrestigeData.flowerValueDiamonts
	}

	GetBeesPrestigeModifier()
	{
		return 1 + this.PrestigeData.beesDiamonts
	}

	GetTreeSpawnTimerPrestigeModifier()
	{
		return 1 + this.PrestigeData.treeSpawnTimerDiamonts
	}

	AddFruitSellCount(amount)
	{
		this.PrestigeData.FruitsSellCount+= amount;

		while(this.PrestigeData.FruitsSellCount >= this.MaxFruitSellCount)
		{
			this.PrestigeData.FruitsSellCount -= this.MaxFruitSellCount;
			this.PrestigeData.Diamonts++;
		}

		// console.log("FruitsSellCount: " + this.PrestigeData.FruitsSellCount + " Diamonts: " + this.PrestigeData.Diamonts)
		this.SetUpdateAction()
	}

	ResetGame(FruitValue, FlowerValue, Bees, TreeSpawnTimer)
	{
		this.PrestigeData.CurrentSeason += 1
		
		if(this.PrestigeData.CurrentSeason > 3)
			this.PrestigeData.CurrentSeason = 0;
		
		this.PrestigeData.CurrentPeriod += 1;

		if(this.PrestigeData.CurrentPeriod > 2)
			this.PrestigeData.CurrentPeriod = 0;

		this.PrestigeData.fruitValueDiamonts = FruitValue
		this.PrestigeData.flowerValueDiamonts = FlowerValue
		this.PrestigeData.beesDiamonts = Bees
		this.PrestigeData.treeSpawnTimerDiamonts = TreeSpawnTimer

		gameManager.StatisticsManager.GlobalStats.PrestigeMade += 1

		console.log(this.PrestigeData.fruitValueDiamonts)

		gameManager.fruitManager.Reset()
		gameManager.flowerManager.Reset()
		gameManager.DogManager.Reset()
		gameManager.BeeManager.Reset()
		gameManager.treeManager.Reset()
		gameManager.MissionManager.UpdateMissionsAmount()
		gameManager.BirdManager.Reset()

		gameManager.Reset()

		this.ApplySeasonTheme()
	}

	ApplySeasonTheme()
	{
		if(this.PrestigeData.CurrentSeason == ESeason.Summer)
  			document.documentElement.setAttribute('data-theme', "Summer")
		else if(this.PrestigeData.CurrentSeason == ESeason.Fall)
  			document.documentElement.setAttribute('data-theme', "Fall")
		else if(this.PrestigeData.CurrentSeason == ESeason.Winter)
  			document.documentElement.setAttribute('data-theme', "Winter")
		else if(this.PrestigeData.CurrentSeason == ESeason.Spring)
  			document.documentElement.setAttribute('data-theme', "Spring")
	}
}
