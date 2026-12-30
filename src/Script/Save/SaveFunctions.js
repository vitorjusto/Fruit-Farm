import { gameManager } from "../../App"
import { SaveData } from "../Save/SaveData";
import BeeData from "../Bees/Entities/BeeData";
import TreeData from "../Tree/Entities/TreeData";
import PrestigeData from "../Prestige/Entities/PrestigeData";
import FruitManagerData from "../Fruits/Entites/FruitManagerData";
import FlowerManagerData from "../Flowers/Entities/FlowerManagerData";
import { CollectBeeOfflineProduction } from "../Bees/Functions/BeeOfflineProduction";

export function SaveGame()
{
	var saveData = GetSaveData()

	localStorage.setItem('saveData', JSON.stringify(saveData));

	const saved = JSON.parse(localStorage.getItem('saveData'));
	// console.log("saved");
	// console.log(saved);
}


export function LoadGame()
{
	try {
		const saved = JSON.parse(localStorage.getItem('saveData'));
		LoadData(saved); // "Ana"

		console.log("loaded");
		console.log(saved);
	} catch (error) {
		console.log("load failed");
		console.log(error);
	}
}

export function GetGameData()
{
	return localStorage.getItem('saveData');
}

export function ClearGameData()
{
	localStorage.removeItem('saveData');
}

function GetSaveData()
{
	var saveData = new SaveData()
	
	saveData.AutoSave = gameManager.AutoSave
	saveData.SaveInterval = gameManager.SaveInterval
	saveData.Money = gameManager.money

	//DogManager
	saveData.DogData = gameManager.DogManager.DogData

	saveData.BeeData = gameManager.BeeManager.BeeData

	saveData.BirdData = gameManager.BirdManager.BirdData

	saveData.TreeData = gameManager.treeManager.TreeData
	saveData.PrestigeData = gameManager.PrestigeManager.PrestigeData
	saveData.MissionData = gameManager.MissionManager.MissionData
	saveData.StatisticsData = gameManager.StatisticsManager.GetData()

	saveData.FruitsData = gameManager.fruitManager.GetFruitsData()
	saveData.FruitManagerData = gameManager.fruitManager.FruitManagerData
	saveData.FlowersData = gameManager.flowerManager.GetFlowersData()
	saveData.FlowerManagerData = gameManager.flowerManager.FlowerManagerData

	saveData.ItemsData.BirdFoodCount = gameManager.ItemManager.BirdFoodCount
	saveData.ItemsData.ButterflyCount = gameManager.ItemManager.ButterflyCount
	saveData.ItemsData.CoffeCount = gameManager.ItemManager.CoffeCount
	saveData.ItemsData.DogToyCount = gameManager.ItemManager.DogToyCount
	saveData.ItemsData.FertilizerCount = gameManager.ItemManager.FertilizerCount
	saveData.ItemsData.HoneyCount = gameManager.ItemManager.HoneyCount
	saveData.ItemsData.ManureCount = gameManager.ItemManager.ManureCount

	saveData.SeedData.GreenSeed = gameManager.seedManager.greenSeed
	saveData.SeedData.OrangeSeed = gameManager.seedManager.orangeSeed
	saveData.SeedData.BlueSeed = gameManager.seedManager.blueSeed
	saveData.SeedData.PinkSeed = gameManager.seedManager.pinkSeed
	saveData.SeedData.GoldSeed = gameManager.seedManager.goldSeed
	saveData.SeedData.RareSeed = gameManager.seedManager.rareSeed

	return saveData
}

function LoadData(saveData)
{
	gameManager.AutoSave = saveData.AutoSave
	gameManager.SaveInterval = saveData.SaveInterval
	gameManager.LoadMoney(saveData.Money)

	//Dog Manager
	gameManager.DogManager.DogData = saveData.DogData
	gameManager.DogManager.UpdateData()
	
	//Bee Manager
	gameManager.BeeManager.BeeData = Object.assign(new BeeData(), saveData.BeeData)
	gameManager.BeeManager.UpdateData()

	//Bird Manager
	gameManager.BirdManager.BirdData = saveData.BirdData
	gameManager.BirdManager.UpdateData()

	//Tree Manager
	gameManager.treeManager.TreeData = Object.assign(new TreeData(), saveData.TreeData)

	//Prestige Manager
	gameManager.PrestigeManager.PrestigeData = Object.assign(new PrestigeData(), saveData.PrestigeData)
	gameManager.PrestigeManager.ApplySeasonTheme()

	gameManager.MissionManager.LoadData(saveData.MissionData)
	gameManager.StatisticsManager.LoadData(saveData.StatisticsData)

	//Fruit Manager (the spawn areas need to be loaded before the fruits)
	gameManager.fruitManager.FruitManagerData = Object.assign(new FruitManagerData(), saveData.FruitManagerData)
	gameManager.fruitManager.LoadFruits(saveData.FruitsData)

	//Flower Manager
	gameManager.flowerManager.FlowerManagerData = Object.assign(new FlowerManagerData(), saveData.FlowerManagerData)
	gameManager.flowerManager.LoadFlowers(saveData.FlowersData)

	gameManager.ItemManager.BirdFoodCount = saveData.ItemsData.BirdFoodCount
	gameManager.ItemManager.ButterflyCount = saveData.ItemsData.ButterflyCount
	gameManager.ItemManager.CoffeCount = saveData.ItemsData.CoffeCount
	gameManager.ItemManager.DogToyCount = saveData.ItemsData.DogToyCount
	gameManager.ItemManager.FertilizerCount = saveData.ItemsData.FertilizerCount
	gameManager.ItemManager.HoneyCount = saveData.ItemsData.HoneyCount
	gameManager.ItemManager.ManureCount = saveData.ItemsData.ManureCount

	gameManager.seedManager.SetGreenSeed(saveData.SeedData.GreenSeed)
	gameManager.seedManager.SetOrangeSeed(saveData.SeedData.OrangeSeed)
	gameManager.seedManager.SetBlueSeed(saveData.SeedData.BlueSeed)
	gameManager.seedManager.SetPinkSeed(saveData.SeedData.PinkSeed)
	gameManager.seedManager.SetGoldSeed(saveData.SeedData.GoldSeed)
	gameManager.seedManager.SetRareSeed(saveData.SeedData.RareSeed)

	//Last one, because it depends on everything already loaded
	CollectBeeOfflineProduction(saveData.SaveDate)
}
