import { gameManager } from '../../App'
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/DogBranchUpgrade'
import { EMissionType } from '../Missions/Enums/EMissionType'
import MissionAction from '../Missions/Entities/MissionAction'
import DogData from '../Dog/Entity/DogData'
import DogToy from '../Dog/Entity/DogToy'
export default class DogManager
{
	ClickValue = 10
	ClickAmount = 10
	MaxClickAmount = 10
	Cooldown = 0
	MaxCooldown = 10

	constructor(context, canvas)
	{
		this.context = context
		this.canvas = canvas

    	this.image = new Image();
   		this.image.src = `/assets/Dog/Dog.png`;
    	this.image.onload = () => {
    	  this.ImageLoaded = true
    	};
    	this.image.onerror = (e) => {
    	  console.log(e)
    	};

		this.DogToy = new DogToy(this.context, this.canvas)

		this.X = 20
		this.Y = 490

		this.DogData = new DogData()

		this.UpdateData()

	}

	Update(deltaTime)
	{
		this.DogToy.Update(deltaTime)

		if(this.DogData.Level == 0)
			return;
		if(!this.ImageLoaded)
			return;
		

		if(this.Cooldown > 0)
		{
			this.Cooldown -= deltaTime * (this.DogToy.IsDogToyActivated()?this.DogData.DogToyCoowdownModifier:1)
    		this.context.drawImage(this.image, 0, 32, 32, 32, this.X, this.Y, 64, 64);

		}else
		{
    		this.context.drawImage(this.image, 0, 0, 32, 32, this.X, this.Y, 64, 64);
		}

	}

	Upgrade()
	{
		if(gameManager.money < this.UpgradePrice)
			return;

		gameManager.StatisticsManager.GlobalStats.TotalDogUpgrades += 1
		gameManager.AddMoney(-this.UpgradePrice)

		this.DogData.Level += 1
		this.UpdateData()

		if(this.DogData.Level == 25)
			this.DogData.BranchUpgrade = GetBranchUpgradeCollection(this.DogData.BranchUpgradeId)
	}

	UpdateData()
	{
		this.UpgradePrice = this.DogData.UpgradePriceBase + this.DogData.Level
		this.ClickValue = this.DogData.ClickValueBase + this.DogData.Level
		this.MaxClickAmount = this.DogData.MaxClickAmountBase + this.DogData.Level
	}

	PetDog()
	{
		if(this.DogData.Level == 0)
			return 0;

		if(this.Cooldown > 0)
			return 0;

		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.PetDog, 0, 1))
		gameManager.StatisticsManager.GlobalStats.AmountofTimeDogWasPet += 1
		gameManager.StatisticsManager.GlobalStats.MoneyGetByDog += this.ClickValue * (this.DogToy.IsDogToyActivated()?this.DogData.DogToyClickMoneyModifier:1)
		
		this.ClickAmount -= 1

		if(this.ClickAmount == 0)
		{
			this.Cooldown = this.MaxCooldown
			this.ClickAmount = this.MaxClickAmount
		}

		return this.ClickValue * (this.DogToy.IsDogToyActivated()?this.DogData.DogToyClickMoneyModifier:1);
	}

	Reset()
	{
		this.DogData.Level = 0

		this.DogData.BranchUpgrade = null
		
		this.UpdateData()
	}

	// ActivateDogToy()
	// {
	// 	const currentDate = new Date();
	// 	currentDate.setHours(currentDate.getHours() + 3);
	// 	this.DogData.DogToyExpireDate = currentDate;
	// }

	// IsDogToyActivated()
	// { 
	// 	return new Date(this.DogData.DogToyExpireDate) > new Date();
	// }
}