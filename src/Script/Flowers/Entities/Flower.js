import {ChangeFlowerBranchUpgrade, GetBranchUpgradeCollection} from '../../BranchUpgrade/Functions/FlowerBranchUpgrade'
import { gameManager } from '../../../App'
import { EMissionType } from '../../Missions/Enums/EMissionType';
import MissionAction from '../../Missions/Entities/MissionAction';
import FlowerData from './FlowerData';

// * One position for each flower slot
const FLOWER_POSITIONS_X = [650, 480, 740, 390, 830, 300, 920, 210, 1010, 120, 1100]
const FLOWER_POSITION_Y = 480

export default class Flower
{
	MoneyPerSecond=0.5;
	X;
	Y;

	constructor(context, id, flowerName, baseUpgradePrice, baseMoneyPerSeconds)
	{
		this.context = context;
		this.Id = id
		this.FlowerName = flowerName
		this.Description = "Daisy, Daisy, give me your answer, dooo"
		this.FlowerData = new FlowerData(flowerName)

		this.BaseUpgradePrice = baseUpgradePrice
		this.BaseMoneyPerSeconds = baseMoneyPerSeconds

		this.UpdateData()
		this.ChangeImage(this.FlowerData.Level)

		this.X = FLOWER_POSITIONS_X[this.Id - 1]
		this.Y = FLOWER_POSITION_Y

    	this.butterflyImage = new Image();
   		this.butterflyImage.src = `/assets/Item/Butterfly.png`;
    	this.butterflyImage.onerror = (e) => {
    	  console.log(e)
    	};
	}

	LoadData(flowerData)
	{
		this.FlowerData = Object.assign(new FlowerData(), flowerData)
		this.UpdateData()
		this.ChangeImage(this.FlowerData.Level)
	}

	UpdateData()
	{
		this.SellingPrice = this.BaseUpgradePrice * (this.FlowerData.Level == 1? 0.6: 1.01 ** this.FlowerData.Level)
		this.UpgradePrice = this.BaseUpgradePrice * gameManager.flowerManager.FlowerManagerData.UpgradePriceModifier * (1.11 ** this.FlowerData.Level)
		this.MoneyPerSecond = this.BaseMoneyPerSeconds * this.FlowerData.Level
	}

	ChangeImage(level)
	{
		
    	this.image = new Image();
		if(level >= 100)
   			this.image.src = "/assets/Flowers/Daisy/Daisy100.png";
		else if(level > 89)
   			this.image.src = "/assets/Flowers/Daisy/Daisy90-99.png";
		else if(level > 79)
   			this.image.src = "/assets/Flowers/Daisy/Daisy80-89.png";
		else if(level > 69)
   			this.image.src = "/assets/Flowers/Daisy/Daisy70-79.png";
		else if(level > 59)
   			this.image.src = "/assets/Flowers/Daisy/Daisy60-69.png";
		else if(level > 49)
   			this.image.src = "/assets/Flowers/Daisy/Daisy50-59.png";
		else if(level > 39)
   			this.image.src = "/assets/Flowers/Daisy/Daisy40-49.png";
		else if(level > 29)
   			this.image.src = "/assets/Flowers/Daisy/Daisy30-39.png";
		else if(level > 19)
   			this.image.src = "/assets/Flowers/Daisy/Daisy20-29.png";
		else if(level > 9)
   			this.image.src = "/assets/Flowers/Daisy/Daisy10-19.png";
		else
   			this.image.src = "/assets/Flowers/Daisy/Daisy1-9.png";

    	this.image.onload = () => {
    	  this.ImageLoaded = true
    	};
    	this.image.onerror = (e) => {
    	  console.log(e)
    	};
	}

	GetMoneyPerSecond()
	{
		return this.MoneyPerSecond * gameManager.PrestigeManager.GetflowerValuePrestigeModifier() * gameManager.flowerManager.FlowerManagerData.MoneyModifier * (this.IsButterflyActive()? 2: 1)
	}

	Update(deltaTime)
	{
		gameManager.AddMoney(this.GetMoneyPerSecond() * deltaTime)
		
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.MoneyCollectedByFlower, 0, this.GetMoneyPerSecond() * deltaTime))
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.MoneyCollectedByEspecificFlower, this.Id, this.GetMoneyPerSecond() * deltaTime))
		
		gameManager.StatisticsManager.GlobalStats.TotalMoneyGetByFlowers += this.GetMoneyPerSecond() * deltaTime;

		if(!this.ImageLoaded)
			return;

		var sx = Math.floor((this.FlowerData.BranchUpgradeId - 1)% 6) * 32
		var sy = Math.floor((this.FlowerData.BranchUpgradeId - 1)/ 6) * 32

    	this.context.drawImage(this.image, sx, sy, 32, 32, this.X, this.Y, 64, 64);

		if(this.IsButterflyActive())
		{
    		this.context.drawImage(this.butterflyImage, this.X + 22, this.Y + 16);
			this.FlowerData.ButterflyCooldown -= deltaTime;
		}
	}
	
	GetNextMoneyPerSecond()
	{
		return this.BaseMoneyPerSeconds * (this.FlowerData.Level + 1)
	}

	UpgradeFlower()
	{
		if(gameManager.money < this.UpgradePrice)
			return;

		gameManager.AddMoney(-this.UpgradePrice)
		gameManager.StatisticsManager.GlobalStats.TotalFlowersUpgrades += 1
		
		this.FlowerData.Level += 1
		this.UpdateData()

		if(this.FlowerData.Level % 10 == 0)
			this.ChangeImage(this.FlowerData.Level)

		if(this.FlowerData.Level == 25)
			this.FlowerData.AvailableBranchUpgrade = GetBranchUpgradeCollection(this.FlowerData.BranchUpgradeId)
	}

	UpdateBranchUpgrade(id)
	{
		gameManager.StatisticsManager.GlobalStats.TotalFlowersBranchUpgrades += 1
		ChangeFlowerBranchUpgrade(this, id)
	}

	ActivateButterfly()
	{
		this.FlowerData.ButterflyCooldown = 7200;//4 hours
	}

	IsButterflyActive()
	{
		return this.FlowerData.ButterflyCooldown > 0;
	}
}