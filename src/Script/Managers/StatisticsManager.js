import GlobalStats from "../Statistics/Entities/GlobalStats";
import FruitStats, { SingularFruitStat } from "../Statistics/Entities/FruitsStats";
import StatisticsData from "../Statistics/Entities/StatisticsData";

export default class StatisticsManager
{
	constructor()
	{
		this.GlobalStats = new GlobalStats()
		this.FruitsStats = new FruitStats()
	}

	GetData()
	{
		const data = new StatisticsData()
		data.GlobalStats = this.GlobalStats
		data.FruitsCollected = this.FruitsStats.FruitsCollected

		return data
	}

	LoadData(statisticsData = new StatisticsData())
	{
		Object.assign(this.GlobalStats, statisticsData.GlobalStats)
		this.FruitsStats.FruitsCollected = statisticsData.FruitsCollected.map(fruitStat => Object.assign(new SingularFruitStat(), fruitStat))
	}
}
