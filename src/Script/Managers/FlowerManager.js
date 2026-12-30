import { gameManager } from '../../App'
import Flower from '../Flowers/Entities/Flower'
import { EMissionType } from '../Missions/Enums/EMissionType';
import MissionAction from '../Missions/Entities/MissionAction';
import NewFlowerAvailable from '../Flowers/Entities/NewFlowerAvailable';
import FlowerManagerData from '../Flowers/Entities/FlowerManagerData';
export default class FlowerManager
{
	Context;
	Canvas;
	Flowers = [];
	FlowerManagerData = new FlowerManagerData()

	constructor(context, canvas)
	{
		this.Context = context
		this.Canvas = canvas
		this.Flowers = []
		this.TotalMoneyPerSecond = 0

		this.AvailableFlowers = []
		this.AvailableFlowers.push(new NewFlowerAvailable("Daisy", 20, 20, 0.5))

	}

	Update(deltaTime)
	{
		this.TotalMoneyPerSecond = 0
		this.Flowers.forEach(element => {
			element.Update(deltaTime)
			this.TotalMoneyPerSecond += element.GetMoneyPerSecond()
		});

		gameManager.MissionManager.MissionAction(new MissionAction(EMissionType.MoneyPerSecond, 0, this.TotalMoneyPerSecond))
		
	}

	AddFlower(newFlowerInfo)
	{
		const price = this.GetPurchasePrice(newFlowerInfo)

		if(gameManager.money < price)
			return -1;

		gameManager.AddMoney(-price)

		var newFlower = this.PlantFlower(newFlowerInfo)

		gameManager.StatisticsManager.GlobalStats.FlowersPurshased += 1
		return newFlower.Id
	}

	GetPurchasePrice(flowerInfo)
	{
		return flowerInfo.Value * this.FlowerManagerData.PurchasePriceModifier
	}

	UpdateData()
	{
		this.Flowers.forEach(flower => flower.UpdateData())
	}

	PlantFlower(flowerInfo)
	{
		var flower = new Flower(this.Context, this.Flowers.length + 1, flowerInfo.FlowerName, flowerInfo.BaseUpgradePrice, flowerInfo.BaseMoneyPerSeconds)
		this.Flowers.push(flower)

		return flower
	}

	GetFlowersData()
	{
		return this.Flowers.map(flower => flower.FlowerData)
	}

	LoadFlowers(flowersData = [])
	{
		this.Flowers = []

		for (const flowerData of flowersData) 
		{
			const flowerInfo = this.AvailableFlowers.find(info => info.FlowerName == flowerData.FlowerName)

			if(flowerInfo)
				this.PlantFlower(flowerInfo).LoadData(flowerData)
		}
	}

	SellFlower(flowerId)
	{
		var sellingFlower = this.Flowers.find((x) => x.Id == flowerId);

		gameManager.AddMoney(sellingFlower.SellingPrice)
		
		gameManager.StatisticsManager.GlobalStats.FlowersSold += 1
		var newId = 1
		var newFlowerList = []

		for (const flower of this.Flowers) 
		{
			if(flower.Id == flowerId)
				continue;

			flower.Id = newId
			newFlowerList.push(flower)
			newId++;
		}

		this.Flowers = newFlowerList
	}

	GetTotalMoneyPerSecond()
	{
		var total = 0
		this.Flowers.forEach((x) => total += x.GetMoneyPerSecond())

		gameManager.StatisticsManager.GlobalStats.VerifyMaxMoneyPerSeconds(total)

		return total
	}

	Reset()
	{
		this.Flowers = [];
		this.FlowerManagerData = new FlowerManagerData()
	}
}
