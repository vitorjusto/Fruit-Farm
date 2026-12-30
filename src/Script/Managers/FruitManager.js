import FruitSpawner from '../Fruits/Entites/FruitSpawner'
import { gameManager } from '../../App';
import { GetAllSeasonalFruit, GetNextFruit } from '../Fruits/Factories/FruitFactory';
import { EFruit, EPeriod, ESeason } from '../Fruits/Enums/FruitsEnums';
import FruitManagerData from '../Fruits/Entites/FruitManagerData';
import Vector2 from '../Shareds/ValueObjects/Vector2';

const FRUIT_SIZE = 64

export default class FruitManager
{
	FruitManagerData = new FruitManagerData()
	ShowSpawnAreas = false//Debug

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

		if(this.ShowSpawnAreas)
			this.DrawSpawnAreas()
	}

	DrawSpawnAreas()
	{
		this.context.fillStyle = 'rgba(255, 0, 0, 0.4)'

		this.FruitManagerData.SpawnAreas.forEach(area => {
			this.context.fillRect(area.X, area.Y, area.Width, area.Height)
		});
	}

	GetRandomSpawnPosition()
	{
		const area = this.GetRandomSpawnArea()

		return new Vector2(area.X + (Math.random() * Math.max(0, area.Width - FRUIT_SIZE)),
						   area.Y + (Math.random() * Math.max(0, area.Height - FRUIT_SIZE)))
	}

	// * Bigger areas have more chance, so the fruits are not concentrated in the small ones
	GetRandomSpawnArea()
	{
		const totalSize = this.FruitManagerData.SpawnAreas.reduce((total, area) => total + (area.Width * area.Height), 0)
		let rng = Math.random() * totalSize

		return this.FruitManagerData.SpawnAreas.find(area => (rng -= area.Width * area.Height) < 0)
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
		return this.FruitsSpawners.map(spawner => {
			spawner.FruitData.FruitsAmount = spawner.FruitsSpawned.length
			return spawner.FruitData
		})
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

	// * Used when the bees collected fruits while the player was outside
	RemoveRandomFruits(amount)
	{
		for (let i = 0; i < amount; i++) 
		{
			const spawners = this.FruitsSpawners.filter(spawner => spawner.FruitsSpawned.length > 0)

			if(spawners.length == 0)
				return

			spawners[Math.floor(Math.random() * spawners.length)].FruitsSpawned.pop()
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
		this.FruitManagerData = new FruitManagerData()
		this.FruitsSpawners = []
		this.FruitsSpawners.push(new FruitSpawner(this.context, this.canvas, 'Apple', 1, 'Simple fruit, simple price', 1, 2, 2, 1, EPeriod.None, ESeason.None))

		this.FruitsSpawners.push(...GetAllSeasonalFruit(this.AvailableSeasonalFruits, this.context, this.canvas))
	}
}