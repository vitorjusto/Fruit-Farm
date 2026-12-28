import { EPeriod, ESeason } from "../../Fruits/Enums/FruitsEnums"

export default class PrestigeData
{
	CurrentSeason = ESeason.Summer
	CurrentPeriod = EPeriod.Day

	Diamonts = 100
	FruitsSellCount = 0

	//Diamonts applied in the current run
	fruitValueDiamonts = 0
	flowerValueDiamonts = 0
	beesDiamonts = 0
	treeSpawnTimerDiamonts = 0
}
