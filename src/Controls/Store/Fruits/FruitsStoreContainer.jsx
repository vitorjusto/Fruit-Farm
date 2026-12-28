import { useEffect, useState } from "react"
import { gameManager } from "../../../App"
import StoreFruitLateralContent from "./StoreLateralContent"
import FruitSpawner from "../../../Script/Fruits/Entites/FruitSpawner"
import '../Styles/StoreBaseContent.css'
import './Styles/FruitStoreBase.css'
import StoreItemButton from './StoreItemButton';
import {ConvertMoneyNumber} from '../../../Script/Shareds/Functions/NumberConverter'

export default function FruitsStoreContainer() 
{
	var [selectedText, setSelectedText] = useState('')
	var [selectedLevel, setSelectedLevel] = useState(0)
	var [selectedDescription, setDescription] = useState('')
	var [selectedSellingPrice, setSelectedSellingPrice] = useState(0)
	var [selectedSpawnTimer, setSelectedSpawnTimer] = useState(0)
	var [selectedUpgradePrice, setSelectedUpgradePrice] = useState(0)
	var [selectedAvaliableBranchUpgrade, setSelectedAvaliableBranchUpgrade] = useState(null)
	var [selectedFruitId, setSelectedFruitId] = useState(0)
	
	var [nextSelectedSpawnTimer, setNextSelectedSpawnTimer] = useState(0)
	var [nextSelectedUpgradePrice, setNextSelectedUpgradePrice] = useState(0)

	var [fruitStoreButtons, setFruitStoreButton] = useState(null)
	var [seasonalFruitStoreButtons, setSeasonalFruitStoreButton] = useState([])
	var [selectedFruitStatesDTO, setSelectedFruitStatesDTO] = useState(null)

	function onClick(fruitSpawner, fruitStatesDTO)
	{
		setSelectedText(fruitSpawner.FruitName)
		setSelectedLevel(fruitSpawner.FruitData.Level)
		setDescription(fruitSpawner.Description)

		setSelectedSellingPrice(ConvertMoneyNumber(fruitSpawner.GetSellingPrice()))
		setSelectedSpawnTimer(fruitSpawner.MaxSpawnCooldown)
		setSelectedUpgradePrice(ConvertMoneyNumber(fruitSpawner.GetUpgradePrice()))

		setSelectedFruitId(fruitSpawner.FruitId)
		setSelectedAvaliableBranchUpgrade(fruitSpawner.FruitData.AvailableBranchUpgrade)

		setNextSelectedSpawnTimer(fruitSpawner.GetNextSpawnCooldown())
		setNextSelectedUpgradePrice(fruitSpawner.GetNextSellingPrice())

		setSelectedFruitStatesDTO(fruitStatesDTO)

		setFruitStoreButton(gameManager.fruitManager.FruitsSpawners.filter(p => p.IsRegularFruit()).map((x, i) => (<StoreItemButton onSelectedChanged={onClick} fruitSpawner={x} fruitId={x.FruitId} key={x.FruitId}/>)))
		setSeasonalFruitStoreButton(gameManager.fruitManager.FruitsSpawners.filter(p => !p.IsRegularFruit()).map((x, i) => (<StoreItemButton onSelectedChanged={onClick} fruitSpawner={x} fruitId={x.FruitId} key={x.FruitId}/>)))
	}
	
	useEffect(() => {

		if(!gameManager)
			return;

		setFruitStoreButton(gameManager.fruitManager.FruitsSpawners.filter(p => p.IsRegularFruit()).map((x, i) => (<StoreItemButton onSelectedChanged={onClick} fruitSpawner={x} fruitId={x.FruitId} key={x.FruitId}/>)))

		setSeasonalFruitStoreButton(gameManager.fruitManager.FruitsSpawners.filter(p => !p.IsRegularFruit()).map((x, i) => (<StoreItemButton onSelectedChanged={onClick} fruitSpawner={x} fruitId={x.FruitId} key={x.FruitId}/>)))

	}, []);

	return(<div className={'ControlContent'}>
				<div className={'FruitStoreButtonsContainer'}>
					<div className={'FruitStoreButtonsBase'}>
						{fruitStoreButtons}
					</div>
					<div className={'SeasonalFruitDivider'} style={{display: (seasonalFruitStoreButtons.length > 0? 'block': 'none')}}>Seasonal Fruits</div>
					<div className={'FruitStoreButtonsBase'}>
						{seasonalFruitStoreButtons}
					</div>
				</div>
				<StoreFruitLateralContent 
						onUpdate={onClick}
						fruitId={selectedFruitId}
						UpgradePrice={selectedUpgradePrice}
						Text={selectedText} 
						Level={selectedLevel} 
						Description={selectedDescription} 
						SellingPrice={selectedSellingPrice} 
						AvaliableBranchUpgrade={selectedAvaliableBranchUpgrade}
						SpawnTimer={selectedSpawnTimer}
						SelectedFruitStatesDTO={selectedFruitStatesDTO}
						NextSelectedSpawnTimer={nextSelectedSpawnTimer}
						NextSelectedUpgradePrice={nextSelectedUpgradePrice}
						/>
			</div>
	)
}