import Bird from "../Birds/Entities/Bird";
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/BirdBranchUpgrade'
import { gameManager } from "../../App";
import BirdData from "../Birds/Entities/BirdData.Js";
import BirdFood from "../Birds/Entities/BirdFood";

export default class BirdManager
{
	constructor(context, canvas)
	{
		this.context = context;
		this.canvas = canvas;

		this.Birds = [];
		this.Images = [`/assets/Birds/BlueBird.png`, `/assets/Birds/RedBird.png`]

		this.maxCooldown = 100;
		this.cooldown = 0;
		this.UpgradePrice = 10
		this.RewardAmount = 2;

		this.BirdFood = new BirdFood(context, this);

		this.BirdData = new BirdData()

		this.UpdateData()
	}

	Update(deltaTime)
	{
		this.Birds.forEach(element => {
			element.Update(deltaTime)
		});

		this.Birds = this.Birds.filter(n => !n.queueDespawn);
		this.cooldown += deltaTime * (this.BirdFood.IsBirdFoodActiveted()?10:1)

		this.BirdFood.Update(deltaTime)

		if(this.cooldown >= this.maxCooldown)
		{
			this.cooldown = 0;
			this.SpawnBird()
		}
	}

	SpawnBird()
	{
		var xspeed = (150 + (Math.random() * 300)) * (Math.random() > 0.5? 1: -1) * this.BirdData.SpeedModifier
		var x = xspeed < 0?this.canvas.width + 120:-120

		var yspeed = ((40 * Math.random()) - 20 ) * this.BirdData.SpeedModifier
		var y = 100 + (Math.random() * 200)

		this.Birds.push(new Bird(this.context,
								 this.canvas,
								 x, 
								 y, 
								 xspeed, 
								 yspeed, 
								 this.Images[Math.floor(Math.random() * this.Images.length)],
								 this.BirdData.BirdHp,
								 this.BirdData.BranchUpgradeId,
								 this.RewardAmount,
								 this.BirdData.IsImprisoned
								))
	}

	VerifyClick(event)
	{
    	const rect = this.canvas.getBoundingClientRect();
    	const scaleX = this.canvas.width / rect.width;
    	const scaleY = this.canvas.height / rect.height;

    	const x = (event.clientX - rect.left) * scaleX;
    	const y = (event.clientY - rect.top) * scaleY;

		this.Birds.forEach(element => {
			element.VerifyClick(x, y)
		});

		this.Birds = this.Birds.filter(n => !n.queueDespawn);
	}

	Upgrade()
	{
		if(gameManager.money < this.UpgradePrice)
			return;

		gameManager.StatisticsManager.GlobalStats.TotalBirdsUpgrades += 1
		gameManager.setMoney(gameManager.money - this.UpgradePrice)

		this.BirdData.Level += 1
		this.UpdateData()
		
		if(this.BirdData.Level == 25)
			this.BirdData.BranchUpgrade = GetBranchUpgradeCollection(this.BirdData.BranchUpgradeId)
		if(this.BirdData.Level == 50)
			this.BirdData.BranchUpgrade = GetBranchUpgradeCollection(this.BirdData.BranchUpgradeId)
	}

	UpdateData()
	{
		this.UpgradePrice = this.BirdData.BaseUpgradePrice * (1.12 ** (this.BirdData.Level))
		this.RewardAmount = Math.floor((this.BirdData.BaseRewardAmount + this.BirdData.Level + (1.01 ** (this.BirdData.Level))) * this.BirdData.RewardAmountModifier)
		this.maxCooldown = this.BirdData.BaseMaxCooldown * (0.98 ** (this.BirdData.Level))
	}

	Reset()
	{
		this.BirdData = new BirdData()
		this.Birds = []
		this.UpdateData()
	}
}