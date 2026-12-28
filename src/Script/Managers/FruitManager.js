import FruitSpawner from '../Fruits/Entites/FruitSpawner'
import { gameManager } from '../../App';
import { GetAllSeasonalFruit, GetNextFruit } from '../Fruits/Factories/FruitFactory';
import { EFruit, EPeriod, ESeason } from '../Fruits/Enums/FruitsEnums';

export default class FruitManager
{
	FruitsSpawners = []
	AvailableSeasonalFruits = [	
		EFruit.ONION, 
		EFruit.TOMATO, 
		EFruit.EGGPLANT, 
		EFruit.SWEET_POTATO, 
		EFruit.PAPAYA, 
		EFruit.KIWI, 
		EFruit.TURNIP, 
		EFruit.CABBAGE, 
		EFruit.DRAGON_FRUIT, 
		EFruit.MARIAN_MANGO, 
		EFruit.GUARANA, 
	]

	constructor(context, canvas)
	{
		this.context = context;
		this.canvas = canvas;
		this.FruitsSpawners.push(new FruitSpawner(context, canvas, 'Apple', 1, 'Simple fruit, simple price', 1, 2, 2, 1, EPeriod.None, ESeason.None))
		this.FruitsSpawners.push(...GetAllSeasonalFruit(this.AvailableSeasonalFruits, context, canvas))
	}

	Update(deltaTime)
	{
		this.FruitsSpawners.forEach(element => {
			element.Update(deltaTime)
		});
	}

	// * Seasonal fruits and the last regular fruit don't unlock another one
	UnlockFruit(fruitId)
	{
		const fruitSpawner = GetNextFruit(fruitId - 1, this.context, this.canvas)

		if(fruitSpawner)
			this.FruitsSpawners.push(fruitSpawner)

		return fruitSpawner
	}

	GetFruitsData()
	{
		return this.FruitsSpawners.map(spawner => spawner.FruitData)
	}

	LoadFruits(fruitsData = [])
	{
		for (const fruitData of fruitsData) 
		{
			const fruitSpawner = this.FruitsSpawners.find(spawner => spawner.FruitId == fruitData.FruitId) ?? this.UnlockFruit(fruitData.FruitId)

			if(fruitSpawner)
				fruitSpawner.LoadData(fruitData)
		}
	}

	GetFullestSpawner()
	{
		return this.FruitsSpawners.reduce((fullest, spawner) => 
			spawner.GetAvailableFruits().length > fullest.GetAvailableFruits().length? spawner: fullest)
	}

	HarvestFruits()
	{
		var total = 0

		this.FruitsSpawners.forEach(element => {
			total += element.HarvestFruits()
		});

		return total;
	}

	// * Get fruits already harvested in the same frame, use this when you need apply fruit price modifier when the fruit is alread collected in the same frame
	GetTotalHarvestedFruits()
	{
		var total = 0

		this.FruitsSpawners.forEach(element => {
			total += element.FruitsHarvestedBuffer.length * element.GetSellingPrice()
		});

		return total;
	}

	Reset()
	{
		this.FruitsSpawners = []
		this.FruitsSpawners.push(new FruitSpawner(this.context, this.canvas, 'Apple', 1, 'Simple fruit, simple price', 1, 2, 2, 1, EPeriod.None, ESeason.None))

		this.FruitsSpawners.push(...GetAllSeasonalFruit(this.AvailableSeasonalFruits, this.context, this.canvas))
	}
}