import MissionAction from "../Missions/Entities/MissionAction";
import Mission from "../Missions/Entities/Mission";
import { gameManager } from "../../App";
import { GetMission } from "../Missions/Factories/MissionFactory";
import BlueSeed from '/assets/Seeds/BlueSeed.png'
import Swal from 'sweetalert2';
import MissionData from '../Missions/Entities/MissionData';

const BASE_MISSIONS_AMOUNT = 3

export default class MissionManager
{

	MissionData = new MissionData()

	LoadData(missionData)
	{
		this.MissionData = Object.assign(new MissionData(), missionData)

		this.MissionData.Missions = this.MissionData.Missions.map(mission => Object.assign(new Mission(), mission))
	}

	// * Creates the missions of the new slots, or removes the ones without a slot (e.g. after a prestige)
	UpdateMissionsAmount()
	{
		const missionsAmount = BASE_MISSIONS_AMOUNT + gameManager.treeManager.TreeData.ExtraMissions

		while(this.MissionData.Missions.length < missionsAmount)
			this.MissionData.Missions.push(this.GetNewMission())

		this.MissionData.Missions.length = missionsAmount
	}

	GetNewMission()
	{
		return GetMission(this.MissionData.MissionsAccomplished, this.MissionData.EspecificMissionObject)
	}

	GetMissionHtml()
	{
		const missions = this.MissionData.Missions.map((mission, index) => this.GetMissionText(mission, index)).join('')

		//The missions fill the first column, the extra ones go to the next column
		var html = `<div style="display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); grid-template-rows: repeat(${BASE_MISSIONS_AMOUNT}, auto); column-gap: 20px">${missions}</div>`

		html += `
				<div style="display: flex; flex-direction: row; justify-content: space-between;">
					<div style="border: 3px solid var(--Screen-Display-Light); 
										background: var(--Screen-Display-Background);
										box-shadow: 5px 5px 5px 0px var(--Screen-Display-Shadow);
										border-radius: 10px;
										margin-Top: 10px;
										height: 30px;
										width: 85%">
											<div style="background: var(--Screen-Display-Light);
												 width:${this.MissionData.GiftPoints > this.MissionData.MaxGiftPoints? '100': (this.MissionData.GiftPoints / this.MissionData.MaxGiftPoints) * 100}%;
												height: 30px">

											</div>
											
											</div>
					<div style="display: flex; justify-content: center; align-items: center; width: 15%" id='giftButton'>
						<img src="/assets/Seeds/BlueSeed.png" style="width: 32px; height: 32px"/>
					</div>
				</div>`
		return html
	}

	HasExtraMissions()
	{
		return this.MissionData.Missions.length > BASE_MISSIONS_AMOUNT
	}

	GetMissionText(mission, index)
	{
		var button = ""

		if(mission.MissionCleared)
			button = `<div class='missionButton' id='missionButton${index}'>Claim</div>`
		else
			button = `<p>${Math.floor(mission.ClearAmount)}/${mission.ClearConditionAmount}</p>`

		return `<div class="PopupSubContainerSmall PopupSubContainerAchivment"><p>${mission.Description}</p>${button}</div>`
	}

	ClaimGift()
	{
		if(this.MissionData.GiftPoints < this.MissionData.MaxGiftPoints)
			return;

		this.MissionData.GiftsGet += 1
		this.MissionData.GiftPoints -= this.MissionData.MaxGiftPoints
		this.MissionData.MaxGiftPoints += 2

		if(this.MissionData.GiftsGet%2 == 0)
				Swal.fire({
							title: 'teste1',
							});
		else if(this.MissionData.GiftsGet%2 == 1)
				Swal.fire({
							title: 'teste2',
							});
	}

	ClaimReward(index)
	{
		const mission = this.MissionData.Missions[index]

		if(!mission.MissionCleared)
			return

		const giftPoints = gameManager.treeManager.TreeData.MissionRewardModifier

		this.MissionData.MissionsAccomplished += 1
		this.MissionData.GiftPoints += giftPoints
		gameManager.StatisticsManager.GlobalStats.MissionsAccomplished = this.MissionData.MissionsAccomplished

		this.MissionData.Missions[index] = this.GetNewMission()

		return this.ShowReward(mission, giftPoints)
	}

	ShowReward(mission, giftPoints)
	{
		return Swal.fire({
			title: 'Mission completed!',
			icon: 'success',
			html: `
				<p>${mission.Description}</p>
				<div class="PopupSubContainerSmall PopupSubContainerAchivment"><p>Gift points</p><p>+${giftPoints}</p></div>`,
			confirmButtonText: 'OK',
			background: 'var(--container)',
			color: 'var(--text-white)',
			confirmButtonColor: 'var(--button-background-color)',
		})
	}

	MissionAction(missionAction)
	{
		this.MissionData.Missions.forEach(mission => {
			if(missionAction.Type == mission.Type)
				mission.Update(missionAction)
		});
	}
}
