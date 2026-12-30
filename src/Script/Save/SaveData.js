import BeeData from "../Bees/Entities/BeeData"
import BirdData from "../Birds/Entities/BirdData.Js"
import DogData from "../Dog/Entity/DogData"
import FruitManagerData from "../Fruits/Entites/FruitManagerData"
import FlowerManagerData from "../Flowers/Entities/FlowerManagerData"
import ItemsSaveData from "../Items/Entities/ItemsSaveData"
import MissionData from "../Missions/Entities/MissionData"
import PrestigeData from "../Prestige/Entities/PrestigeData"
import SeedsSaveData from "../Seeds/Entities/SeedsSaveData"
import StatisticsData from "../Statistics/Entities/StatisticsData"
import TreeData from "../Tree/Entities/TreeData"

export class SaveData
{
	constructor()
	{
		this.DogData = new DogData()
		this.BeeData = new BeeData()
		this.BirdData = new BirdData()
		this.TreeData = new TreeData()
		this.PrestigeData = new PrestigeData()
		this.MissionData = new MissionData()
		this.StatisticsData = new StatisticsData()
		this.ItemsData = new ItemsSaveData()
		this.SeedData = new SeedsSaveData()

		this.FruitsData = []//List of FruitData
		this.FruitManagerData = new FruitManagerData()
		this.FlowersData = []//List of FlowerData
		this.FlowerManagerData = new FlowerManagerData()

		this.SaveDate = new Date()
		this.Money = 0
		this.AutoSave = true
		this.SaveInterval = 1000
	}
}
