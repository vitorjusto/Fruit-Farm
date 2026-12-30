import { gameManager } from "../../../App"
import { ConvertIntegerNumber, ConvertMoneyNumber } from "../../Shareds/Functions/NumberConverter"
import MissionAction from "../../Missions/Entities/MissionAction"
import { EMissionType } from "../../Missions/Enums/EMissionType"
import Swal from 'sweetalert2'

export function CollectBeeOfflineProduction(saveDate)
{
	const beeData = gameManager.BeeManager.BeeData

	if(beeData.Level == 0)
		return

	// Protege contra data no futuro (relógio alterado)
	const outSeconds = Math.max(0, (Date.now() - new Date(saveDate).getTime()) / 1000)

	const flowerSeconds = Math.min(outSeconds, beeData.FlowerCollectingTime * 3600)
	const fruitSeconds = Math.min(outSeconds, beeData.FruitCollectingTime * 3600)

	const fruits = Math.floor(beeData.FruitsPerSecond * fruitSeconds)
	const fruitsMoney = beeData.FruitsMoneyPerSecond * fruitSeconds
	const flowersMoney = gameManager.flowerManager.GetTotalMoneyPerSecond() * flowerSeconds * beeData.FlowerCollectingBonus
	const money = fruitsMoney + flowersMoney

	gameManager.fruitManager.RemoveRandomFruits(fruits)

	gameManager.AddMoney(money)
	gameManager.StatisticsManager.GlobalStats.MoneyCollectedByBees += money
	gameManager.StatisticsManager.GlobalStats.FruitsCollectedByBees += fruits

	gameManager.PrestigeManager.AddFruitSellCount(fruits)
	gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.CollectFruit, 0, fruits))
	gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.FruitCollectedByBees, 0, fruits))
	gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.MoneyCollectedByFlower, 0, flowersMoney))

	if(fruits > 0 || money >= 1)
		ShowOfflineProduction(money, fruits)
}

function ShowOfflineProduction(money, fruits)
{
	Swal.fire({
		title: 'Welcome back!',
		html: `
			<div style="background: url('/assets/Bees/Bee.png'); image-rendering: pixelated; width: 32px; height: 32px; scale: 3; margin: 30px auto"></div>
			<p>While you were away, your bees collected:</p>
			<div class="PopupSubContainerSmall PopupSubContainerAchivment"><p>Money</p><p>$${ConvertMoneyNumber(money)}</p></div>
			<div class="PopupSubContainerSmall PopupSubContainerAchivment"><p>Fruits</p><p>${ConvertIntegerNumber(fruits)}</p></div>`,
		confirmButtonText: 'OK',
		background: 'var(--container)',
		color: 'var(--text-white)',
		confirmButtonColor: 'var(--button-background-color)',
	})
}
