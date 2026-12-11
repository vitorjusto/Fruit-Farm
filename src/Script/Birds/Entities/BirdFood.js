
export default class BirdFood
{
	constructor(context, birdManager)
	{
		this.context = context;
		this.BirdManager = birdManager

		this.image = new Image();
		this.image.src = `/assets/Item/BirdFood.png`;

		this.image.onload = () => {
		  this.ImageLoaded = true
		};

		this.image.onerror = (e) => {
		  console.log(e)
		};
	}

	
	Update(deltaTime)
	{
		if(this.IsBirdFoodActiveted())
    		this.context.drawImage(this.image, 1100, 480, 64, 64);
	}

	IsBirdFoodActiveted()
	{
		return new Date(this.BirdManager.BirdData.BirdFoodTimer) > new Date();
	}

	ActivateBirdFood()
	{
		const currentDate = new Date();
		currentDate.setHours(currentDate.getHours() + 2);
		
		this.BirdManager.BirdData.BirdFoodTimer = currentDate;
	}
}