import { gameManager } from "../../../App"
import { useState } from 'react';
import { SaveGame, GetGameData, ClearGameData } from "../../../Script/Save/SaveFunctions";

const DEBUG_VALUES = [
	{ Name: 'Money', SetValue: (value) => gameManager.LoadMoney(value) },
	{ Name: 'Green Seed', SetValue: (value) => gameManager.seedManager.SetGreenSeed(value) },
	{ Name: 'Orange Seed', SetValue: (value) => gameManager.seedManager.SetOrangeSeed(value) },
	{ Name: 'Blue Seed', SetValue: (value) => gameManager.seedManager.SetBlueSeed(value) },
	{ Name: 'Pink Seed', SetValue: (value) => gameManager.seedManager.SetPinkSeed(value) },
	{ Name: 'Gold Seed', SetValue: (value) => gameManager.seedManager.SetGoldSeed(value) },
	{ Name: 'Rare Seed', SetValue: (value) => gameManager.seedManager.SetRareSeed(value) },
]

export default function DebugMenu() 
{
  const [autoSave, setAutoSave] = useState(gameManager.AutoSave);
  const [saveInterval, setSaveInterval] = useState(gameManager.SaveInterval);
  const [showSpawnAreas, setShowSpawnAreas] = useState(gameManager.fruitManager.ShowSpawnAreas);
  const [showPerchPoints, setShowPerchPoints] = useState(gameManager.treeManager.ShowPerchPoints);
  const [values, setValues] = useState({});

	function ApplyValues()
	{
		DEBUG_VALUES.forEach(x => {
			if(values[x.Name])//Empty fields are not changed
				x.SetValue(Number(values[x.Name]))
		});

		setValues({})
	}

	function ToggleSpawnAreas(show)
	{
		gameManager.fruitManager.ShowSpawnAreas = show
		setShowSpawnAreas(show)
	}

	function TogglePerchPoints(show)
	{
		gameManager.treeManager.ShowPerchPoints = show
		setShowPerchPoints(show)
	}

	function SaveSettings()
	{
		WriteDebugData()

		SaveGame()
	}

	function WriteDebugData()
	{
		gameManager.AutoSave = autoSave
		gameManager.SaveInterval = saveInterval

	}

	async function GetData()
	{
		
   		try {
   		  await navigator.clipboard.writeText(GetGameData());
   		} catch (err) {
   		  console.error('Copy failed', err);
   		}
	}

	function ClearData()
	{
		ClearGameData()
		WriteDebugData()
	}

	return(
		<>
			<input type="checkbox"
			 checked={autoSave}
        	 onChange={(e) => setAutoSave(e.target.checked)}/>Auto Save<br/><br/>
			Save Interval <br/>
			<input type="input" value={saveInterval} onChange={(e) => setSaveInterval(e.target.value)}></input>
			<div className={'TabButton'} style={{height: '50px'}} onClick={() => SaveSettings()}>Save Settings & Game</div>
			<div className={'TabButton'} style={{height: '50px'}} onClick={() => GetData()}>Copy game data on Clipboard</div>
			<div className={'TabButton'} style={{height: '50px'}} onClick={() => ClearData()}>Clear Game Data</div>
			<br/>
			<input type="checkbox"
			 checked={showSpawnAreas}
        	 onChange={(e) => ToggleSpawnAreas(e.target.checked)}/>View Tree Spawn Area<br/>
			<input type="checkbox"
			 checked={showPerchPoints}
        	 onChange={(e) => TogglePerchPoints(e.target.checked)}/>View Bird Perch Points<br/><br/>
			{DEBUG_VALUES.map(x => (
				<div key={x.Name}>
					{x.Name} <input type="number" value={values[x.Name] ?? ''} onChange={(e) => setValues({...values, [x.Name]: e.target.value})}/>
				</div>
			))}
			<div className={'TabButton'} style={{height: '50px'}} onClick={() => ApplyValues()}>Set Values</div>
		</>
	)
}