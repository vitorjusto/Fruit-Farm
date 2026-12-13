
export default class BeeCoffee
{

	constructor(manager)
	{
		this.manager = manager
		this.ExpireDate = new Date(0)
		this.Duration = 2 // horas
		this.Multiplier = 2
	}

	IsActivated()
	{
		return new Date(this.ExpireDate) > new Date()
	}

	Activate()
	{
		const currentDate = new Date()
		currentDate.setHours(currentDate.getHours() + this.Duration)
		this.ExpireDate = currentDate
	}

	GetMultiplier()
	{
		return this.IsActivated() ? this.Multiplier : 1
	}
}