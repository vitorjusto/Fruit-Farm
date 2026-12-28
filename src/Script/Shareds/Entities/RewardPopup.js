const FONT = '14px "Press Start 2P"'

export default class RewardPopup
{
	Duration = 1//in Seconds
	RiseSpeed = 60//in px/s

	constructor(context, x, y, text, image)
	{
		this.context = context
		this.X = x
		this.Y = y
		this.text = text
		this.image = image

		this.timeLeft = this.Duration
		this.queueDespawn = false
	}

	Update(deltaTime)
	{
		this.timeLeft -= deltaTime
		this.Y -= this.RiseSpeed * deltaTime

		if(this.timeLeft <= 0)
		{
			this.queueDespawn = true
			return
		}

		this.Draw()
	}

	Draw()
	{
		this.context.save()
		this.context.globalAlpha = this.timeLeft / this.Duration

		this.context.drawImage(this.image, this.X, this.Y, 32, 32)

		this.context.font = FONT
		this.context.textBaseline = 'middle'
		this.context.lineJoin = 'round'
		this.context.lineWidth = 4
		this.context.strokeStyle = 'black'
		this.context.fillStyle = 'white'
		this.context.strokeText(this.text, this.X + 36, this.Y + 16)
		this.context.fillText(this.text, this.X + 36, this.Y + 16)

		this.context.restore()
	}
}
