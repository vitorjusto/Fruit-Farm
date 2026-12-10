import Bird from "../Birds/Bird"
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/BirdBranchUpgrade'
import { gameManager } from "../../App";
import BirdBranchUpgrade from "../Birds/BirdBranchUpgrade.Js";

export default class BirdManager
{

	constructor(context, canvas)
	{
		this.context = context;
		this.canvas = canvas;

		this.maxCooldown = 100;
		this.cooldown = this.maxCooldown;
		this.SeedsAmount = 2;
		this.Birds = [];
		this.UpgradePrice = 10
		this.Level = 1
		this.BranchUpgradeId = 1

		this.BaseUpgradePrice = 1
		this.BaseSeedsAmount = 2
		this.BaseMaxCooldown = 100
		this.SeedAmountModifier = 1
		this.BirdHp = 1
		this.SpeedModifier = 1

		this.BirdFoodTimer = new Date(0);
    	this.image = new Image();
   		this.image.src = `/assets/Item/BirdFood.png`;
    	this.image.onload = () => {
    	  this.ImageLoaded = true
    	};
    	this.image.onerror = (e) => {
    	  console.log(e)
    	};

		this.LoadImage()
		this.BranchUpgradeData = new BirdBranchUpgrade()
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
		return new Date(this.BirdFoodTimer) > new Date();
	}

	SpawnBird()
	{
		var xspeed = (150 + (Math.random() * 300)) * (Math.random() > 0.5? 1: -1) * this.SpeedModifier
		var x = xspeed < 0?this.canvas.width + 120:-120

		var yspeed = ((40 * Math.random()) - 20 ) * this.SpeedModifier
		var y = 100 + (Math.random() * 200)

		this.Birds.push(new Bird(this.context,
								 this.canvas,
								 x, 
								 y, 
								 xspeed, 
								 yspeed, 
								 this.Images[Math.floor(Math.random() * this.Images.length)],
								 this.BirdHp,
								 this.BranchUpgradeId,
								 this.SeedsAmount,
								 this.BranchUpgradeData.IsImprisoned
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

		this.Level += 1
		this.UpdateData()
		
		if(this.Level == 25)
			this.BranchUpgrade = GetBranchUpgradeCollection(this.BranchUpgradeId)
		if(this.Level == 50)
			this.BranchUpgrade = GetBranchUpgradeCollection(this.BranchUpgradeId)
	}

	UpdateData()
	{
		this.UpgradePrice = this.BaseUpgradePrice * (1.12 ** (this.Level))
		this.SeedsAmount = Math.floor((this.BaseSeedsAmount + this.Level + (1.01 ** (this.Level))) * this.SeedAmountModifier)
		this.maxCooldown = this.BaseMaxCooldown * (0.98 ** (this.Level))
	}

	Reset()
	{
		this.Level = 1
		this.BranchUpgradeId = 1
		this.BaseUpgradePrice = 1
		this.BaseSeedsAmount = 1
		this.BaseMaxCooldown = 100
		this.SeedAmountModifier = 1
		this.BirdHp = 1
		this.SpeedModifier = 1

		this.Birds = []
		this.UpdateData()
	}

	ActivateBirdFood()
	{
		const currentDate = new Date();
		currentDate.setHours(currentDate.getHours() + 2);
		this.BirdFoodTimer = currentDate;
	}
}