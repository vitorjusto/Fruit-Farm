import { gameManager } from "../../../App"
import { useState } from 'react';
import { SaveGame, GetGameData, ClearGameData } from "../../../Script/Save/SaveFunctions";

export default function DebugMenu() 
{
  const [autoSave, setAutoSave] = useState(gameManager.AutoSave);
  const [saveInterval, setSaveInterval] = useState(gameManager.SaveInterval);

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
		</>
	)
}