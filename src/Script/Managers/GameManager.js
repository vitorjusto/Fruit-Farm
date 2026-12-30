import BackgroundManager from './BackgroundManager'
import FruitManager from './FruitManager'
import TreeManager from './TreeManager'
import FlowerManager from './FlowerManager'
import DogManager from './DogManager'
import BeeManager from './BeeManager'
import PrestigeManager from './PrestigeManager'
import BirdManager from './BirdManager'
import MissionManager from './MissionManager'
import {ConvertMoneyNumber} from '../Shareds/Functions/NumberConverter'
import StatisticsManager from './StatisticsManager'
import RewardPopupManager from './RewardPopupManager'
import { SaveGame, LoadGame } from '../Save/SaveFunctions'

export default class GameManager
{
	context;
	canvas;

	skyManager;
	fruitManager;
	seedManager;
	ItemManager;

	money;
	setMoney;

	AutoSave = true;
	SaveInterval = 1000;

	constructor(canvas, money, setMoney)
	{
		this.canvas = canvas
		this.context = canvas.getContext("2d");
		
    	if (!this.context) throw new Error("Canvas 2D not avaliable");
		
		this.context.imageSmoothingEnabled = false;
		this.PrestigeManager = new PrestigeManager()
		this.skyManager = new BackgroundManager(this.context, this.canvas)
		this.treeManager = new TreeManager(this.context, this.canvas)
		this.DogManager = new DogManager(this.context, this.canvas)
		this.BeeManager = new BeeManager(this.context, this.canvas)
		this.BirdManager = new BirdManager(this.context, this.canvas)
		this.MissionManager = new MissionManager()
		this.RewardPopupManager = new RewardPopupManager(this.context, this.canvas)

		this.fruitManager = new FruitManager(this.context, this.canvas)
		this.flowerManager = new FlowerManager(this.context, this.canvas)

		this.money = money 
		this.setMoney = setMoney
		this.StatisticsManager = new StatisticsManager()

		this.GameLoaded = false
	}

	start() 
	{
		if(this.GameLoaded)
			return;
		LoadGame()

		setInterval(() => {
			if(this.AutoSave)
				SaveGame()
		}, this.SaveInterval)//300000

		this.running = true;
		this.loop(0);

		this.GameLoaded = true
	}

  	stop() 
	{
    	this.running = false;
    	cancelAnimationFrame(this.animationId);
  	}

	lastTime = 0;

  	loop = (timestamp) => {
    	if (!this.running) return;

  		const deltaTime = (timestamp - this.lastTime) / 1000; // segundos desde o último frame
  		this.lastTime = timestamp;
		
    	this.update(deltaTime);

    	this.animationId = requestAnimationFrame(this.loop);
  	};

  	update(deltaTime) 
	{
		this.skyManager.update()
		this.BeeManager.Update(deltaTime)
		this.treeManager.Update(deltaTime)
		this.DogManager.Update(deltaTime)
		this.fruitManager.Update(deltaTime)
		this.flowerManager.Update(deltaTime)
		this.BirdManager.Update(deltaTime)
		this.BeeManager.BeeSwarm.Update(deltaTime)//After everything, so the bees are drawn in front
		this.RewardPopupManager.Update(deltaTime)
		this.treeManager.DrawPerchPoints()
  	}

	HarvestFruits(event)
	{
		var total = this.fruitManager.HarvestFruits()
		total += this.DogManager.PetDog()

		this.AddMoney(total)

		this.BirdManager.VerifyClick(event)
	}

	AddMoney(amount)
	{
		this.money += amount
		this.setMoney(ConvertMoneyNumber(this.money))

	}

	LoadMoney(money = this.money)//Saves made before the money was saved keep the initial value
	{
		this.money = money
		this.setMoney(ConvertMoneyNumber(this.money))
	}

	Reset()
	{
		this.money = 0
		this.setMoney(ConvertMoneyNumber(this.money))
	}
}
