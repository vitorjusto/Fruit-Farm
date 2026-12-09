import { EMissionType } from "../Missions/Enums/EMissionType";
import MissionAction from "../Missions/Entities/MissionAction";
import Mission from "../Missions/Entities/Mission";
import { gameManager } from "../../App";
import { GetMission, especificMissionObjectDTO } from "../Missions/Factories/MissionFactory";
import BlueSeed from '/assets/Seeds/BlueSeed.png'
import Swal from 'sweetalert2';

export default class MissionManager
{

	GiftPoints = 0;
	MaxGiftPoints = 4;
	GiftsGet = 0;
	constructor()
	{
		this.MissionsAccomplished = 0
		this.dto = new especificMissionObjectDTO()

		this.Mission1 = new Mission(EMissionType.CollectFruit, 1, "Collect any fruit", 10);
		this.Mission2 = new Mission(EMissionType.MoneyCollectedByFlower, 1, "Money collected by flower", 200);
		this.Mission3 = new Mission(EMissionType.BirdsTakendown, 1, "Birds taken down", 10);

	}

	GetMissionHtml()
	{
		var html = this.GetMissionText(this.Mission1, 1)
		html += this.GetMissionText(this.Mission2, 2)
		html += this.GetMissionText(this.Mission3, 3)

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
												 width:${this.GiftPoints > this.MaxGiftPoints? '100': (this.GiftPoints / this.MaxGiftPoints) * 100}%;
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
		if(this.GiftPoints < this.MaxGiftPoints)
			return;

		this.GiftsGet += 1
		this.GiftPoints -= this.MaxGiftPoints
		this.MaxGiftPoints += 2

		if(this.GiftsGet%2 == 0)
				Swal.fire({
							title: 'teste1',
							});
		else if(this.GiftsGet%2 == 1)
				Swal.fire({
							title: 'teste2',
							});
	}

	ClaimReward(missionId)
	{
		this.MissionsAccomplished += 1
		this.GiftPoints += 1
		gameManager.StatisticsManager.GlobalStats.MissionsAccomplished = this.MissionsAccomplished

		if(missionId == 1)
			this.Mission1 = GetMission(this.MissionsAccomplished, this.dto);
		if(missionId == 2)
			this.Mission2 = GetMission(this.MissionsAccomplished, this.dto);
		if(missionId == 3)
			this.Mission3 = GetMission(this.MissionsAccomplished, this.dto);
	}

	MissionAction(missionAction)
	{
		if(missionAction.Type == this.Mission1.Type)
			this.Mission1.Update(missionAction)
		if(missionAction.Type == this.Mission2.Type)
			this.Mission2.Update(missionAction)
		if(missionAction.Type == this.Mission3.Type)
			this.Mission3.Update(missionAction)
	}
}
