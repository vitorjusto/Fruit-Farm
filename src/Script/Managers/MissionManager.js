import MissionAction from "../Missions/Entities/MissionAction";
import Mission from "../Missions/Entities/Mission";
import { gameManager } from "../../App";
import { GetMission } from "../Missions/Factories/MissionFactory";
import BlueSeed from '/assets/Seeds/BlueSeed.png'
import Swal from 'sweetalert2';
import MissionData from '../Missions/Entities/MissionData';

export default class MissionManager
{

	MissionData = new MissionData()

	LoadData(missionData)
	{
		this.MissionData = Object.assign(new MissionData(), missionData)

		this.MissionData.Mission1 = Object.assign(new Mission(), this.MissionData.Mission1)
		this.MissionData.Mission2 = Object.assign(new Mission(), this.MissionData.Mission2)
		this.MissionData.Mission3 = Object.assign(new Mission(), this.MissionData.Mission3)
	}

	GetMissionHtml()
	{
		var html = this.GetMissionText(this.MissionData.Mission1, 1)
		html += this.GetMissionText(this.MissionData.Mission2, 2)
		html += this.GetMissionText(this.MissionData.Mission3, 3)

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
					<div style="display: flex; justify-content: center; align-items: center; width: 15%" id='button4'>
						<img src="/assets/Seeds/BlueSeed.png" style="width: 32px; height: 32px"/>
					</div>
				</div>`
		return html
	}

	GetMissionText(mission, missionId)
	{
		var button = ""

		if(mission.MissionCleared)
			button = `<div class='missionButton' id='button${missionId}'>Claim</div>`
		else
			button = `<p>${mission.ClearAmount}/${mission.ClearConditionAmount}</p>`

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

	ClaimReward(missionId)
	{
		this.MissionData.MissionsAccomplished += 1
		this.MissionData.GiftPoints += 1
		gameManager.StatisticsManager.GlobalStats.MissionsAccomplished = this.MissionData.MissionsAccomplished

		if(missionId == 1)
			this.MissionData.Mission1 = GetMission(this.MissionData.MissionsAccomplished, this.MissionData.EspecificMissionObject);
		if(missionId == 2)
			this.MissionData.Mission2 = GetMission(this.MissionData.MissionsAccomplished, this.MissionData.EspecificMissionObject);
		if(missionId == 3)
			this.MissionData.Mission3 = GetMission(this.MissionData.MissionsAccomplished, this.MissionData.EspecificMissionObject);
	}

	MissionAction(missionAction)
	{
		if(missionAction.Type == this.MissionData.Mission1.Type)
			this.MissionData.Mission1.Update(missionAction)
		if(missionAction.Type == this.MissionData.Mission2.Type)
			this.MissionData.Mission2.Update(missionAction)
		if(missionAction.Type == this.MissionData.Mission3.Type)
			this.MissionData.Mission3.Update(missionAction)
	}
}
