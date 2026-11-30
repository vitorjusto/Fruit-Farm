import { gameManager } from '../../App'
import { ESeason } from '../Fruits/Enums/FruitsEnums'
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/TreeBranchUpgrade'

export default class TreeManager
{
	BranchUpgrade = null
	Size = 100
	FruitSpawnModifier = 1
	NerfSeasonalFruits = false

	constructor(context, canvas)
	{
		this.context = context
		this.canvas = canvas

		this.Reset();

		this.SellingPriceModifier = 1
		this.UpgradePriceModifier = 1
		this.ManureCooldown = 0;

    	this.imgCope = new Image();
   		this.imgCope.src = `/assets/Tree/Cope.png`;
    	this.imgCope.onload = () => {

    	};
    	this.imgCope.onerror = (e) => {
    	  console.log(e)
    	};

    	this.imgBranch = new Image();
   		this.imgBranch.src = `/assets/Tree/Branch.png`;
    	this.imgBranch.onload = () => {

    	};
    	this.imgBranch.onerror = (e) => {
    	  console.log(e)
    	};
	}

	Update(deltaTime)
	{
		this.context.drawImage(this.imgBranch, ((this.canvas.width) / 2) - (this.imgBranch.width * 2), 110, this.imgBranch.width * 4, this.imgBranch.height * 4);

		var branchUpgradeId = 3
		var sx = Math.floor((branchUpgradeId - 1)% 4) * 250
		var sy = Math.floor((branchUpgradeId - 1)/ 4) * 110

		this.context.drawImage(this.imgCope, sx, sy, 250, 110, ((this.canvas.width) / 2) - 500, 110, 1000, 440);

		//Draw ground
		this.context.fillStyle = this.GetCurrentSeasonColor()
    	this.context.fillRect(0, (this.canvas.height) - 60, this.canvas.width, 280);

		if(this.IsManureActive())
			this.ManureCooldown -= deltaTime
	}

	GetCurrentSeasonColor()
	{
		if(gameManager.PrestigeManager.CurrentSeason == ESeason.Summer)
			return "rgba(0, 255, 0, 1)"
		else if(gameManager.PrestigeManager.CurrentSeason == ESeason.Fall)
			return "rgb(255, 123, 0)"
		else if(gameManager.PrestigeManager.CurrentSeason == ESeason.Winter)
			return "rgb(199, 236, 255)"
		else if(gameManager.PrestigeManager.CurrentSeason == ESeason.Spring)
			return "rgb(240, 53, 215)"
	}

	Upgrade()
	{
		if(gameManager.money < this.UpgradePrice)
			return;

		gameManager.StatisticsManager.GlobalStats.TotalTreeUpgrades += 1
		gameManager.setMoney(gameManager.money - this.UpgradePrice)

		this.UpgradePrice += 1
		this.Size += 1
		this.Level += 1

		this.FruitSpawnModifier += 0.01

		if(this.Level == 25)
			this.BranchUpgrade = GetBranchUpgradeCollection(this.BranchUpgradeId)
	}

	GetFruitSpawnModifier()
	{
		return this.FruitSpawnModifier * gameManager.PrestigeManager.GetTreeSpawnTimerPrestigeModifier() * (this.IsManureActive()?3:1)
	}

	GetNextFruitSpawnModifier()
	{
		return this.FruitSpawnModifier + 0.01
	}
	
	Reset()
	{
		this.Level = 1
		this.UpgradePrice = 1
		this.Size = 100

		this.BranchUpgradeId = 1
		this.BranchUpgrade = null
		this.FruitSpawnModifier = 1

		this.NerfSeasonalFruits = false
	}

	ActivateManure()
	{
		this.ManureCooldown = 14400;//4 hours
	}

	IsManureActive()
	{
		return this.ManureCooldown > 0;
	}
}