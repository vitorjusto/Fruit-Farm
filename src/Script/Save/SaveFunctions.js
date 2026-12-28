import { gameManager } from "../../App"
import { SaveData } from "../Save/SaveData";
import BeeData from "../Bees/Entities/BeeData";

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

	//DogManager
	saveData.DogData = gameManager.DogManager.DogData

	saveData.BeeData = gameManager.BeeManager.BeeData
	saveData.FlowerData = gameManager.flowerManager.GetFlowerData()

	saveData.BirdData = gameManager.BirdManager.BirdData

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

	//Dog Manager
	gameManager.DogManager.DogData = saveData.DogData
	gameManager.DogManager.UpdateData()
	
	//Bee Manager
	gameManager.BeeManager.BeeData = Object.assign(new BeeData(), saveData.BeeData)
	gameManager.BeeManager.UpdateData()
	CalculateMoneyGotWhenOut(saveData)

	//Bird Manager
	gameManager.BirdManager.BirdData = saveData.BirdData
	gameManager.BirdManager.UpdateData()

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
}

function CalculateMoneyGotWhenOut(saveData)
{
	if(saveData.BeeData.Level == 0)
		return

	// dataDoUltimoSave pode ser um Date ou um timestamp em ms
	const lastSave = new Date(saveData.SaveDate).getTime();

	let outSeconds = (Date.now() - lastSave) / 1000;

  // Protege contra data no futuro (relógio alterado)
	if (outSeconds < 0) outSeconds = 0;

	const maxSeconds = saveData.BeeData.FlowerCollectingTime * 3600;
	const totalSeconds = Math.min(outSeconds, maxSeconds);

	const moneyCollected = saveData.FlowerData.MoneyPerSeconds * totalSeconds * saveData.BeeData.FlowerCollectingBonus

	gameManager.AddMoney(moneyCollected)
	gameManager.StatisticsManager.GlobalStats.MoneyCollectedByBees += moneyCollected
}