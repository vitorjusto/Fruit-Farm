const MEASURE_TIME = 5//in Seconds

// * Measures how much the bees collect per second, the average is saved in BeeData to estimate what they produce when the player is outside
export default class BeeProduction
{
	constructor(beeManager)
	{
		this.BeeManager = beeManager
		this.StartMeasure()
	}

	StartMeasure()
	{
		this.Time = 0
		this.Fruits = 0
		this.Money = 0
	}

	AddFruit(price)
	{
		this.Fruits += 1
		this.Money += price
	}

	Update(deltaTime)
	{
		if(deltaTime > 1)//The tab was hidden, the game was not running
			return

		this.Time += deltaTime

		if(this.Time < MEASURE_TIME)
			return

		var beeData = this.BeeManager.BeeData
		beeData.FruitsPerSecond = this.GetAverage(beeData.FruitsPerSecond, this.Fruits / this.Time)
		beeData.FruitsMoneyPerSecond = this.GetAverage(beeData.FruitsMoneyPerSecond, this.Money / this.Time)

		this.StartMeasure()
	}

	GetAverage(savedAverage, currentValue)
	{
		return savedAverage == 0? currentValue: (savedAverage + currentValue) / 2
	}
}
