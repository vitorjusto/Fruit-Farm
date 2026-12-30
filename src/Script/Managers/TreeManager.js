import { gameManager } from '../../App'
import { ESeason } from '../Fruits/Enums/FruitsEnums'
import { GetBranchUpgradeCollection } from '../../Script/BranchUpgrade/Functions/TreeBranchUpgrade'
import TreeData from '../Tree/Entities/TreeData'
import Vector2 from '../Shareds/ValueObjects/Vector2'

export default class TreeManager
{
	TreeData = new TreeData()

	// * Points where the birds can land (More Nests), the feet of the bird stay on the point
	PerchPoints = [
		new Vector2(490, 260),
		new Vector2(535, 215),
		new Vector2(600, 200),
		new Vector2(665, 215),
		new Vector2(710, 260),
	]
	ShowPerchPoints = false//Debug

	constructor(context, canvas)
	{
		this.context = context
		this.canvas = canvas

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
			this.TreeData.ManureCooldown -= deltaTime
	}

	DrawPerchPoints()
	{
		if(!this.ShowPerchPoints)
			return

		this.context.fillStyle = 'red'

		this.PerchPoints.forEach(point => {
			this.context.fillRect(point.X - 4, point.Y - 4, 8, 8)
		});
	}

	GetCurrentSeasonColor()
	{
		if(gameManager.PrestigeManager.PrestigeData.CurrentSeason == ESeason.Summer)
			return "rgba(0, 255, 0, 1)"
		else if(gameManager.PrestigeManager.PrestigeData.CurrentSeason == ESeason.Fall)
			return "rgb(255, 123, 0)"
		else if(gameManager.PrestigeManager.PrestigeData.CurrentSeason == ESeason.Winter)
			return "rgb(199, 236, 255)"
		else if(gameManager.PrestigeManager.PrestigeData.CurrentSeason == ESeason.Spring)
			return "rgb(240, 53, 215)"
	}

	Upgrade()
	{
		if(gameManager.money < this.TreeData.UpgradePrice)
			return;

		gameManager.StatisticsManager.GlobalStats.TotalTreeUpgrades += 1
		
		gameManager.AddMoney(-this.TreeData.UpgradePrice)

		this.TreeData.UpgradePrice += 1
		this.TreeData.Size += 1
		this.TreeData.Level += 1

		this.TreeData.FruitSpawnModifier += 0.01

		if(this.TreeData.Level == 25 || this.TreeData.Level == 50)
			this.TreeData.BranchUpgrade = GetBranchUpgradeCollection(this.TreeData.BranchUpgradeId)
	}

	GetFruitSpawnModifier()
	{
		return this.TreeData.FruitSpawnModifier * gameManager.PrestigeManager.GetTreeSpawnTimerPrestigeModifier() * (this.IsManureActive()?3:1)
	}

	GetNextFruitSpawnModifier()
	{
		return this.TreeData.FruitSpawnModifier + 0.01
	}
	
	Reset()
	{
		var manureCooldown = this.TreeData.ManureCooldown
		this.TreeData = new TreeData()
		this.TreeData.ManureCooldown = manureCooldown
	}

	ActivateManure()
	{
		this.TreeData.ManureCooldown = 14400;//4 hours
	}

	IsManureActive()
	{
		return this.TreeData.ManureCooldown > 0;
	}
}