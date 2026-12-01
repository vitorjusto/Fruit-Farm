import { gameManager } from "../../App"
import { SaveData } from "../Save/SaveData";

export function SaveGame()
{
	var saveData = GetSaveData()

	localStorage.setItem('saveData', JSON.stringify(saveData));

	const saved = JSON.parse(localStorage.getItem('saveData'));
	console.log("saved");
	console.log(saved);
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
}