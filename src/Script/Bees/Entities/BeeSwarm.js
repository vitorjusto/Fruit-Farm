import Projectile from "../../Shareds/Entities/Projectile"

export default class BeeSwarm
{
	Bees = []
	Speed = 400//in px/s, updated by the BeeManager

	constructor(context, x, y)
	{
		this.context = context
		this.X = x
		this.Y = y

		this.beeImage = new Image()
		this.beeImage.src = `/assets/Bees/Bee.png`
	}

	SendBee(target, onArrive)
	{
		this.Bees.push(new Projectile(this.context, this.X, this.Y, target, this.beeImage, onArrive, { speed: this.Speed, frameDuration: 0.1 }))
	}

	Update(deltaTime)
	{
		this.Bees.forEach(bee => {
			bee.Update(deltaTime)
		});

		var returningBees = this.Bees.filter(bee => bee.queueDespawn && bee.target != this).map(bee => this.CreateReturningBee(bee))

		this.Bees = this.Bees.filter(bee => !bee.queueDespawn).concat(returningBees)
	}

	//The hive (this) is the target of the way back
	CreateReturningBee(bee)
	{
		return new Projectile(this.context, bee.X, bee.Y, this, this.beeImage, () => {}, { speed: this.Speed, frameDuration: 0.1})
	}
}
