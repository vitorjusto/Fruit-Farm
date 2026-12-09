import { gameManager } from "../../App"
import { SaveData } from "../Save/SaveData";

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


function GetSaveData()
{
	var saveData = new SaveData()
	
	//DogManager
	//TODO: Add branchUpgradeId
	saveData.DogData.Level = gameManager.DogManager.Level
	saveData.DogData.BranchUpgrade = gameManager.DogManager.BranchUpgrade
	saveData.DogData.DogToyExpireDate = gameManager.DogManager.DogToyExpireDate

	saveData.BeeData.Level = gameManager.BeeManager.Level
	saveData.BeeData.BranchUpgrade = gameManager.BeeManager.BranchUpgrade
	saveData.BeeData.CoffeExpireDate = gameManager.BeeManager.CoffeExpireDate
	saveData.BeeData.BranchUpgradeId = gameManager.BeeManager.BranchUpgradeId

	saveData.BirdData.Level = gameManager.BirdManager.Level
	saveData.BirdData.BranchUpgrade = gameManager.BirdManager.BranchUpgrade
	saveData.BirdData.BirdFoodTimer = gameManager.BirdManager.BirdFoodTimer
	saveData.BirdData.BranchUpgradeId = gameManager.BirdManager.BranchUpgradeId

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

	//Dog Manager
	//TODO: Add branchUpgradeId
	gameManager.DogManager.Level = saveData.DogData.Level
	gameManager.DogManager.BranchUpgrade = saveData.DogData.BranchUpgrade
	gameManager.DogManager.DogToyExpireDate = saveData.DogData.DogToyExpireDate
	gameManager.DogManager.UpdateData()
	
	//Bee Manager
	gameManager.BeeManager.Level = saveData.BeeData.Level
	gameManager.BeeManager.BranchUpgrade = saveData.BeeData.BranchUpgrade
	gameManager.BeeManager.CoffeExpireDate = saveData.BeeData.CoffeExpireDate
	gameManager.BeeManager.BranchUpgradeId = saveData.BeeData.BranchUpgradeId
	gameManager.BeeManager.UpdateData()

	//Bird Manager
	gameManager.BirdManager.Level = saveData.BirdData.Level
	gameManager.BirdManager.BranchUpgrade = saveData.BirdData.BranchUpgrade
	gameManager.BirdManager.BirdFoodTimer = saveData.BirdData.BirdFoodTimer
	gameManager.BirdManager.BranchUpgradeId = saveData.BirdData.BranchUpgradeId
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