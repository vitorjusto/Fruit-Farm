import Vector2 from "../../Shareds/ValueObjects/Vector2"

// * Position of the feet inside of the bird sprite (64x64)
const FEET_X = 32
const FEET_Y = 44

// * Makes a bird land somewhere for a while, and then fly away
export default class BirdPerch
{
	IsLanded = false
	Finished = false

	constructor(bird, point, duration)
	{
		this.bird = bird
		this.Point = point
		this.Position = new Vector2(point.X - FEET_X, point.Y - FEET_Y)//Where the sprite is drawn
		this.TimeLeft = duration//in Seconds
		this.FlyAwaySpeed = bird.ySpeed

		const flightTime = Math.abs((this.Position.X - bird.X) / bird.xSpeed)
		bird.ySpeed = (this.Position.Y - bird.Y) / flightTime
	}

	Update(deltaTime)
	{
		if(this.Finished)
			return

		if(this.IsLanded)
			this.Rest(deltaTime)
		else if(this.HasArrived())
			this.Land()
	}

	HasArrived()
	{
		return (this.bird.X - this.Position.X) * Math.sign(this.bird.xSpeed) >= 0
	}

	Land()
	{
		this.IsLanded = true
		this.bird.X = this.Position.X
		this.bird.Y = this.Position.Y
	}

	Rest(deltaTime)
	{
		this.TimeLeft -= deltaTime

		if(this.TimeLeft > 0)
			return

		this.IsLanded = false
		this.Finished = true
		this.bird.ySpeed = this.FlyAwaySpeed
	}
}
