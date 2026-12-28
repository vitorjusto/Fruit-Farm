import { useState } from "react"
import { gameManager } from "../../../App"
import { ChangeTreeBranchUpgrade } from "../../../Script/BranchUpgrade/Functions/TreeBranchUpgrade"
import { ChangeDogBranchUpgrade } from "../../../Script/BranchUpgrade/Functions/DogBranchUpgrade"
import { ChangeBeeBranchUpgrade } from "../../../Script/BranchUpgrade/Functions/BeeBranchUpgrade"
import { ChangeBirdBranchUpgrade } from "../../../Script/BranchUpgrade/Functions/BirdBranchUpgrade"
import {ConvertMoneyNumber} from '../../../Script/Shareds/Functions/NumberConverter'

import UtilityStoreLateralContent from "./UtilityStoreLateralContent"
import '../Styles/StoreBaseContent.css'
import StoreItemButton from './StoreItemButton';
import Swal from 'sweetalert2'

import dogIcon from '/assets/Dog/DogIcon.png'
import beeIcon from '/assets/Bees/honeycomb.png'
import birdIcon from '/assets/Birds/BirdIcon.png'
import treeIcon from '/assets/Tree/treeIcon.png'

export default function UtilityStoreBaseContainer() 
{
	var [selectedName, setSelectedName] = useState('')
	var [selectedLevel, setSelectedLevel] = useState('')
	var [selectedDescription, setSelectedDescription] = useState('')

	var [selectedUpgradeText1, setSelectedUpgradeText1] = useState('')
	var [selectedUpgradeValue1, setSelectedUpgradeValue1] = useState('')
	var [selectedUpgradeNextValue1, setSelectedUpgradeNextValue1] = useState('')

	var [selectedUpgradeText2, setSelectedUpgradeText2] = useState('')
	var [selectedUpgradeValue2, setSelectedUpgradeValue2] = useState('')
	var [selectedUpgradeNextValue2, setSelectedUpgradeNextValue2] = useState('')

	var [selectedUpgradePrice, setSelectedUpgradePrice] = useState('')
	var [selectUpgradeAction, setSelectUpgradeAction] = useState(() => {})

	var [selectedBranchUpgrade, setSelectedBranchUpgrade] = useState(() => {})
	var [selectedBranchUpgradeAction, setSelectedBranchUpgradeAction] = useState(() => {})
	
	var [selectedOnItemUsed, setSelectedOnItemUsed] = useState(() => {})

	function onTreeSelected()
	{
		setSelectedName("Tree")
		setSelectedLevel(gameManager.treeManager.TreeData.Level)
		setSelectedDescription("This is where fruits come from")
		
		setSelectedUpgradeText1("Size")
		setSelectedUpgradeValue1(gameManager.treeManager.TreeData.Size)
		setSelectedUpgradeNextValue1(gameManager.treeManager.TreeData.Size + 1)

		setSelectedUpgradeText2("Fruit Spawn Timer Modifier")
		setSelectedUpgradeValue2(ConvertMoneyNumber(gameManager.treeManager.GetFruitSpawnModifier()))
		setSelectedUpgradeNextValue2(ConvertMoneyNumber(gameManager.treeManager.GetNextFruitSpawnModifier()))

		setSelectedUpgradePrice(ConvertMoneyNumber(gameManager.treeManager.TreeData.UpgradePrice))
		setSelectUpgradeAction(() => onTreeUpgrade)

		setSelectedBranchUpgrade(gameManager.treeManager.TreeData.BranchUpgrade)
		setSelectedBranchUpgradeAction(() => (id) => 
			{
				ChangeTreeBranchUpgrade(gameManager.treeManager, id)
				onTreeSelected()
			})

		setSelectedOnItemUsed(() => () =>  {
			if(gameManager.treeManager.IsManureActive())
			{
				Swal.fire({
					title: "You aready using this item.",
					icon: "info",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
			else if(gameManager.ItemManager.ManureCount > 0)
			{
				Swal.fire({
					title: 'Do you wanna use compost?',
					icon: "question",
					html: '',
					confirmButtonText: 'Yes',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					cancelButtonText: 'No',
					showCancelButton: true,
				  }).then((result) => {
					if (result.isConfirmed) 
					{
						gameManager.ItemManager.ManureCount -= 1
						gameManager.treeManager.ActivateManure()
					}
					});
			
			}else
			{
				Swal.fire({
					title: "You Don't have compost, you can buy more in the shop.",
					icon: "error",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
		})
	}

	function onTreeUpgrade()
	{
		gameManager.treeManager.Upgrade()
		onTreeSelected()
		
	}


	function onDogSelected()
	{
		setSelectedName("Dog")
		setSelectedLevel(gameManager.DogManager.DogData.Level)
		setSelectedDescription("Is so friendly that gives you money when you pet (click).")
		
		setSelectedUpgradeText1("Money per click")
		setSelectedUpgradeValue1(ConvertMoneyNumber(gameManager.DogManager.ClickValue))
		setSelectedUpgradeNextValue1(ConvertMoneyNumber(gameManager.DogManager.ClickValue + 1))

		setSelectedUpgradeText2("Max Click Amount")
		setSelectedUpgradeValue2(ConvertMoneyNumber(gameManager.DogManager.MaxClickAmount))
		setSelectedUpgradeNextValue2(ConvertMoneyNumber(gameManager.DogManager.MaxClickAmount + 1))

		setSelectedUpgradePrice(ConvertMoneyNumber(gameManager.DogManager.UpgradePrice))
		setSelectUpgradeAction(() => onDogUpgrade)

		setSelectedBranchUpgrade(gameManager.DogManager.DogData.BranchUpgrade)
		setSelectedBranchUpgradeAction(() => (id) => { ChangeDogBranchUpgrade(gameManager.DogManager, id); onDogSelected()} )

		setSelectedOnItemUsed(() => () =>  {
			if(gameManager.DogManager.DogToy.IsDogToyActivated())
			{
				Swal.fire({
					title: "You aready using this item.",
					icon: "info",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
			else if(gameManager.ItemManager.DogToyCount > 0)
			{
				Swal.fire({
					title: 'Do you wanna use dog toy?',
					icon: "question",
					html: '',
					confirmButtonText: 'Yes',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					cancelButtonText: 'No',
					showCancelButton: true,
				  }).then((result) => {
					if (result.isConfirmed) 
					{
						gameManager.ItemManager.DogToyCount -= 1
						gameManager.DogManager.DogToy.ActivateDogToy()
					}
					});
			
			}else
			{
				Swal.fire({
					title: "You Don't have Dog Toy, you can buy more in the shop.",
					icon: "error",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
		})
	}

	function onDogUpgrade()
	{
		gameManager.DogManager.Upgrade()
		onDogSelected()
		
	}

	function onBeesSelected()
	{
		setSelectedName("Bees")
		setSelectedLevel(gameManager.BeeManager.BeeData.Level)
		setSelectedDescription("Helps you collect fruits and flowers when you go away.")
		
		setSelectedUpgradeText1("Fruits Collect Coowldown")
		setSelectedUpgradeValue1(ConvertMoneyNumber(gameManager.BeeManager.MaxCooldown) + "s")
		setSelectedUpgradeNextValue1(ConvertMoneyNumber(gameManager.BeeManager.MaxCooldown - 0.01) + "s")

		setSelectedUpgradeText2("Bees Speed")
		setSelectedUpgradeValue2(ConvertMoneyNumber(gameManager.BeeManager.GetSpeed(gameManager.BeeManager.BeeData.Level)) + "px/s")
		setSelectedUpgradeNextValue2(ConvertMoneyNumber(gameManager.BeeManager.GetSpeed(gameManager.BeeManager.BeeData.Level + 1)) + "px/s")

		setSelectedUpgradePrice(ConvertMoneyNumber(gameManager.BeeManager.UpgradePrice))
		setSelectUpgradeAction(() => onBeeUpgrade)

		setSelectedBranchUpgrade(gameManager.BeeManager.BeeData.BranchUpgrade)
		setSelectedBranchUpgradeAction(() => (id) =>  { ChangeBeeBranchUpgrade(gameManager.BeeManager, id); onBeesSelected()})

		setSelectedOnItemUsed(() => () =>  {
			if(gameManager.BeeManager.BeeCoffee.IsActivated())
			{
				Swal.fire({
					title: "You aready using this item.",
					icon: "info",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
			else if(gameManager.ItemManager.CoffeCount > 0)
			{
				Swal.fire({
					title: 'Do you wanna use coffe?',
					icon: "question",
					html: '',
					confirmButtonText: 'Yes',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					cancelButtonText: 'No',
					showCancelButton: true,
				  }).then((result) => {
					if (result.isConfirmed) 
					{
						gameManager.ItemManager.CoffeCount -= 1
						gameManager.BeeManager.BeeCoffee.Activate()
					}
					});
			
			}else
			{
				Swal.fire({
					title: "You Don't have Coffe, you can buy more in the shop.",
					icon: "error",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
		})
	}

	function onBeeUpgrade()
	{
		gameManager.BeeManager.Upgrade()
		onBeesSelected()
		
	}

	function onBirdSelected()
	{
		setSelectedName("Bird")
		setSelectedLevel(gameManager.BirdManager.BirdData.Level)
		setSelectedDescription("Gives seed when you kill them.")
		
		setSelectedUpgradeText1("Reward amount")
		setSelectedUpgradeValue1(ConvertMoneyNumber(gameManager.BirdManager.RewardAmount))
		setSelectedUpgradeNextValue1(ConvertMoneyNumber(gameManager.BirdManager.RewardAmount + 1))

		setSelectedUpgradeText2("Cooldown")
		setSelectedUpgradeValue2(ConvertMoneyNumber(gameManager.BirdManager.maxCooldown) + "s")
		setSelectedUpgradeNextValue2(ConvertMoneyNumber(gameManager.BirdManager.maxCooldown - 1) + "s")

		setSelectedUpgradePrice(ConvertMoneyNumber(gameManager.BirdManager.UpgradePrice))
		setSelectUpgradeAction(() => onBirdUpgrade)

		setSelectedBranchUpgrade(gameManager.BirdManager.BirdData.BranchUpgrade)
		setSelectedBranchUpgradeAction(() => (id) =>{ ChangeBirdBranchUpgrade(gameManager.BirdManager, id); onBirdSelected()})

		setSelectedOnItemUsed(() => () =>  {
			if(gameManager.BirdManager.BirdFood.IsBirdFoodActiveted())
			{
				Swal.fire({
					title: "You aready using this item.",
					icon: "info",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
			else if(gameManager.ItemManager.BirdFoodCount > 0)
			{
				Swal.fire({
					title: 'Do you wanna use bird food?',
					icon: "question",
					html: '',
					confirmButtonText: 'Yes',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					cancelButtonText: 'No',
					showCancelButton: true,
				  }).then((result) => {
					if (result.isConfirmed) 
					{
						gameManager.ItemManager.BirdFoodCount -= 1
						gameManager.BirdManager.BirdFood.ActivateBirdFood()
					}
					});
			
			}else
			{
				Swal.fire({
					title: "You Don't have Bird food, you can buy more in the shop.",
					icon: "error",
					confirmButtonText: 'OK',
					background:'var(--container)',
					color: 'var(--text-white)',
					confirmButtonColor: 'var(--button-background-color)',
					showCancelButton: false,
				  })
			}
		})

	}

	function onBirdUpgrade()
	{
		gameManager.BirdManager.Upgrade()
		onBirdSelected()
		
	}
	const beeSprite = gameManager.BeeManager.GetSpritePosition()

	return(<div className={'ControlContent'}>
				<div className={'StoreButtonsBase'}>
					<StoreItemButton Icon={treeIcon} ItemName={"Tree"} onClick={onTreeSelected}/>
					<StoreItemButton Icon={beeIcon} ItemName={"Bees"} onClick={onBeesSelected} SpriteX={beeSprite.X} SpriteY={beeSprite.Y}/>
					<StoreItemButton Icon={dogIcon} ItemName={"Dog"} onClick={onDogSelected}/>
					<StoreItemButton Icon={birdIcon} ItemName={"Bird"} onClick={onBirdSelected}/>
				</div>
				<UtilityStoreLateralContent 
					Name={selectedName}
					Level={selectedLevel}
					Description={selectedDescription}

					UpgradeText1={selectedUpgradeText1} 
					UpgradeValue1={selectedUpgradeValue1} 
					UpgradeNextValue1={selectedUpgradeNextValue1} 

					UpgradeText2={selectedUpgradeText2} 
					UpgradeValue2={selectedUpgradeValue2} 
					UpgradeNextValue2={selectedUpgradeNextValue2}
					UpgradePrice={selectedUpgradePrice}
					UpgradeAction={selectUpgradeAction}

					BranchUpgrade={selectedBranchUpgrade}
					BranchUpgradeAction={selectedBranchUpgradeAction}

					OnItemUsed = {selectedOnItemUsed}
				/>
			</div>
	)
}