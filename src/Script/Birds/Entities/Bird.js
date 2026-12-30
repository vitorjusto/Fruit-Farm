import { gameManager } from "../../../App";
import MissionAction from "../../Missions/Entities/MissionAction";

import { EMissionType } from "../../Missions/Enums/EMissionType";
import { GiveBirdRewards } from "../Functions/BirdFunctions";

import { SpawnSmallBirds } from "../Factories/BirdFactory";
export default class Bird
{
	context;
	X;
	Y;
	Perch = null;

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

		this.DamageAnimationFrame = 0;
	}

	Update(deltaTime)
	{
		if(this.queueDespawn)
			return;

		if(!this.ImageLoaded)
			return;

		this.Perch?.Update(deltaTime)

		if(!this.Perch?.IsLanded)
			this.Fly(deltaTime)

		if(this.DamageAnimationFrame > 0)
			this.DamageAnimationFrame -= deltaTime *300

		if(this.DamageAnimationFrame < 0)
			this.DamageAnimationFrame = 0

		this.DrawImage()

		if(this.X < -200 || this.X > this.canvas.width + 200)
			this.queueDespawn = true;
	}

	Fly(deltaTime)
	{
		this.AnimationCooldown -= deltaTime

		if(this.AnimationCooldown <= 0)
		{
			this.sx = this.sx == 0? 32: 0;
			this.AnimationCooldown+= 0.2
		}

		this.X += this.xSpeed * deltaTime
		this.Y += this.ySpeed * deltaTime
	}

	DrawImage()
	{

		this.context.save();
		this.context.translate(this.xSpeed > 0? 0: this.canvas.width, 0);
		this.context.scale(this.xSpeed > 0? 1: -1, 1);

		var sy = (this.BranchUpgradeId - 1) * 32

		this.context.drawImage(this.image, this.sx, sy, 32, 32, this.xSpeed > 0?this.X: this.canvas.width - this.X, this.Y, 64, 64);

		this.context.filter = `brightness(0) invert(1) opacity(${this.DamageAnimationFrame}%)`;
    	this.context.drawImage(this.image, this.sx, sy, 32, 32, this.xSpeed > 0?this.X: this.canvas.width - this.X, this.Y, 64, 64);

		this.context.filter = 'none';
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

		this.Defeat()
	}

	Defeat()
	{
		this.Hp -= 1

		if(this.Hp > 0)
		{
			this.DamageAnimationFrame = 100
			return;
		}

		this.queueDespawn = true
		
		if(this.IsImprisoned)
		{
			SpawnSmallBirds(this.X, this.Y, this.SeedAmount)
			return;
		}

		if(gameManager.BirdManager.BirdData.IsPowered)
		{
			var total = gameManager.fruitManager.GetTotalHarvestedFruits()
			gameManager.AddMoney(total * 4)
		}

		gameManager.StatisticsManager.GlobalStats.TotalBirdsTakenDown += 1
		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.BirdsTakendown, 0, 1))
		
		GiveBirdRewards(this)
	}
}