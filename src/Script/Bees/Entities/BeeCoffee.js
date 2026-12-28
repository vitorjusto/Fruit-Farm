
export default class BeeCoffee
{

	constructor(manager)
	{
		this.manager = manager
		this.Duration = 2 // horas
		this.Multiplier = 2
	}

	IsActivated()
	{
		return new Date(this.manager.BeeData.CoffeeExpireDate) > new Date()
	}

	Activate()
	{
		const currentDate = new Date()
		currentDate.setHours(currentDate.getHours() + this.Duration)
		this.manager.BeeData.CoffeeExpireDate = currentDate
	}

	GetMultiplier()
	{
		return this.IsActivated() ? this.Multiplier : 1
	}
}