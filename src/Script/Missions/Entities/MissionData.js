import { EMissionType } from "../Enums/EMissionType"
import { especificMissionObjectDTO } from "../Factories/MissionFactory"
import Mission from "./Mission"

export default class MissionData
{
	Mission1 = new Mission(EMissionType.CollectFruit, 1, "Collect any fruit", 10)
	Mission2 = new Mission(EMissionType.MoneyCollectedByFlower, 1, "Money collected by flower", 200)
	Mission3 = new Mission(EMissionType.BirdsTakendown, 1, "Birds taken down", 10)

	MissionsAccomplished = 0
	EspecificMissionObject = new especificMissionObjectDTO()

	GiftPoints = 0
	MaxGiftPoints = 4
	GiftsGet = 0
}
