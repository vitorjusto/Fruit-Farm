import Bird from "../Birds/Bird"
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/BirdBranchUpgrade'
import { gameManager } from "../../App";
import BirdData from "../Birds/BirdData.Js";

export default class BirdManager
{
	constructor(context, canvas)
	{
		this.context = context;
		this.canvas = canvas;

		this.maxCooldown = 100;
		this.cooldown = this.maxCooldown;
		this.Birds = [];
		this.UpgradePrice = 10
		this.SeedsAmount = 2;

    	this.image = new Image();
   		this.image.src = `/assets/Item/BirdFood.png`;
    	this.image.onload = () => {
    	  this.ImageLoaded = true
    	};
    	this.image.onerror = (e) => {
    	  console.log(e)
    	};

		this.LoadImage()
		this.BirdData = new BirdData()
	}

	LoadImage()
	{
		this.Images = [`/assets/Birds/BlueBird.png`, `/assets/Birds/RedBird.png`]
	}

	Update(deltaTime)
	{
		this.Birds.forEach(element => {
			element.Update(deltaTime)
		});

		this.Birds = this.Birds.filter(n => !n.queueDespawn);
		this.cooldown -= deltaTime * (this.IsBirdFoodActiveted()?10:1)

		if(this.IsBirdFoodActiveted())
		{
    		this.context.drawImage(this.image, 1100, 480, 64, 64);
		}

		if(this.cooldown <= 0)
		{
			this.cooldown = this.maxCooldown;
			this.SpawnBird()
		}
	}

	IsBirdFoodActiveted()
	{
		return new Date(this.BirdData.BirdFoodTimer) > new Date();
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
								 this.SeedsAmount,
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
		this.SeedsAmount = Math.floor((this.BirdData.BaseSeedsAmount + this.BirdData.Level + (1.01 ** (this.BirdData.Level))) * this.BirdData.SeedAmountModifier)
		this.maxCooldown = this.BirdData.BaseMaxCooldown * (0.98 ** (this.BirdData.Level))
	}

	Reset()
	{
		this.BirdData = new BirdData()
		this.Birds = []
		this.UpdateData()
	}

	ActivateBirdFood()
	{
		const currentDate = new Date();
		currentDate.setHours(currentDate.getHours() + 2);
		this.BirdData.BirdFoodTimer = currentDate;
	}
}