import { gameManager } from "../../../App";
import MissionAction from "../../Missions/Entities/MissionAction";

import { EMissionType } from "../../Missions/Enums/EMissionType";
import { ERewardTableID } from "../Enums/BirdEnums";
export default class Bird
{
	context;
	X;
	Y;

	constructor(context, canvas, x, y, xSpeed, ySpeed, image, hp, branchUpgradeId, seedAmount, isImprisoned)
	{
		this.context = context;
		this.canvas = canvas;

		this.X = x;
		this.Y = y;
		this.Size = 50

		this.xSpeed = xSpeed
		this.ySpeed = ySpeed

		this.queueDespawn = false

		this.AnimationCooldown = 0.2;
		this.sx = 0

    	this.image = new Image();
   		this.image.src = image;
    	this.image.onload = () => {
    	  this.ImageLoaded = true
    	};
    	this.image.onerror = (e) => {
    	  console.log(e)
    	};

		this.Hp = hp
		this.BranchUpgradeId = branchUpgradeId
		this.SeedAmount = seedAmount;
		this.IsImprisoned = isImprisoned

	}

	Update(deltaTime)
	{
		if(this.queueDespawn)
			return;

		if(!this.ImageLoaded)
			return;

		this.AnimationCooldown -= deltaTime

		if(this.AnimationCooldown <= 0)
		{
			this.sx = this.sx == 0? 32: 0;
			this.AnimationCooldown+= 0.2
		}

		this.X += this.xSpeed * deltaTime
		this.Y += this.ySpeed * deltaTime

		this.DrawImage()

		if(this.X < -200 || this.X > this.canvas.width + 200)
			this.queueDespawn = true;
	}

	DrawImage()
	{

		this.context.save();
		this.context.translate(this.xSpeed > 0? 0: this.canvas.width, 0);
		this.context.scale(this.xSpeed > 0? 1: -1, 1);

		var sy = (this.BranchUpgradeId - 1) * 32
    	this.context.drawImage(this.image, this.sx, sy, 32, 32, this.xSpeed > 0?this.X: this.canvas.width - this.X, this.Y, 64, 64);
		this.context.restore();

	}

	VerifyClick(x, y)
	{
		if(this.queueDespawn)
			return;
		

		if(this.X - this.Size > x)
			return;

		if(this.X + (this.Size * 2)  < x)
			return;

		if(this.Y - this.Size > y)
			return;

		if(this.Y + (this.Size * 2) < y)
			return;

		this.Hp -= 1

		if(this.Hp > 0)
			return;

		this.queueDespawn = true
		
		if(this.IsImprisoned)
		{
			this.SpawnSmallBirds()
			return;
		}

		if(gameManager.BirdManager.BirdData.IsPowered)
		{
			var total = gameManager.fruitManager.GetTotalHarvestedFruits()
			gameManager.AddMoney(total * 4)
		}

		gameManager.StatisticsManager.GlobalStats.TotalBirdsTakenDown += 1
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.BirdsTakendown, 0, 1))
		
		for (let index = 0; index < this.SeedAmount; index++) 
		{
			this.GiveReward()
		}
	}

	GiveReward()
	{
		let sum = 0
		gameManager.BirdManager.BirdData.RewardTable.forEach(n => (sum += n.Chance));

		var rng = Math.random() * sum;
		var currentNumber = 0;

		for (const item of gameManager.BirdManager.BirdData.RewardTable) 
		{
			currentNumber += item.Chance
				
			if(currentNumber > rng)
			{
				this.ApplyReward(item.id)
				break;
			}
		}
	}

	ApplyReward(rewardId)
	{
		switch (rewardId) {
			case ERewardTableID.GreenSeed:
				gameManager.seedManager.AddGreenSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
				break;

			case ERewardTableID.OrangeSeed:
				gameManager.seedManager.AddOrangeSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
				break;

			case ERewardTableID.BlueSeed:
				gameManager.seedManager.AddBlueSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
				break;

			case ERewardTableID.PinkSeed:
				gameManager.seedManager.AddPinkSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
				break;

			case ERewardTableID.GoldSeed:
				gameManager.seedManager.AddGoldSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
				break;

			case ERewardTableID.RareSeed:
				gameManager.seedManager.AddRareSeed(gameManager.BirdManager.BirdData.SeedMultiplier);
				break;

			case ERewardTableID.Money:
				gameManager.AddMoney(1000 * gameManager.BirdManager.BirdData.MoneyMultiplier * gameManager.BirdManager.BirdData.Level);
				break;

			default:
				console.warn(`Recompensa desconhecida: ${rewardId}`);
				break;
	}	
	}

	SpawnSmallBirds()
	{
		for (let index = 0; index < 3; index++) 
		{
			this.SpawnBird()
		}
	}

	SpawnBird()
	{
		var xspeed = (150 + (Math.random() * 300)) * (Math.random() > 0.5? 1: -1)

		var yspeed = ((40 * Math.random()) - 20 )
		console.log("teste")
		gameManager.BirdManager.Birds.push(new Bird(this.context,
													this.canvas,
													this.X, 
													this.Y, 
													xspeed, 
													yspeed, 
													`/assets/Birds/SmallBird.png`,
													1,
													1,
													this.SeedAmount,
													false
													))
	}
}