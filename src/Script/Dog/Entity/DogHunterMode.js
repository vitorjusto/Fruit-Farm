import { gameManager } from "../../../App";
import Projectile from "../../Shareds/Entities/Projectile";


export default class DogHunterMode
{
	cooldown = 0;
	maxCooldown = 3;

	projs = []

	X
	y
	constructor(context, x, y)
	{
		this.context = context;
		this.X = x;
		this.Y = y

		this.ammoImage = new Image()
		this.ammoImage.src = `/assets/Dog/DogAmmo.png`
	}
	Update(deltaTime, isDogOnCooldown)
	{
		if(isDogOnCooldown)
		{
			
			this.cooldown += deltaTime;

			if(this.cooldown > this.maxCooldown)
			{
				this.cooldown = 0;

				var birds = gameManager.BirdManager.Birds

				if(birds.length > 0)
				{
					var bird = birds[Math.floor(Math.random() * birds.length)]
					this.projs.push(new Projectile(this.context, this.X, this.Y, bird, this.ammoImage, () => bird.Defeat()))
				}
			}

		}
		this.projs.forEach(element => {
			element.Update(deltaTime)
		});

		this.projs = this.projs.filter(n => !n.queueDespawn);
	}
}
