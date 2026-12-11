import { gameManager } from "../../../App";
export default class DogToy
{
	
	constructor(context, canvas)
	{
		this.context = context
		this.canvas = canvas

		this.toyImage = new Image();
		this.toyImage.src = `/assets/Item/DogToy.png`;
		this.toyImage.onload = () => {
		  this.ImageLoaded = true
		};
		this.toyImage.onerror = (e) => {
		  console.log(e)
		};

		this.X = 70
		this.Y = 530
	}

	Update(deltaTime)
	{
		if(!this.ImageLoaded)
			return;

		if(this.IsDogToyActivated())
		{
			this.context.drawImage(this.toyImage, this.X, this.Y, 32, 32);
		}
	}

	ActivateDogToy()
	{
		const currentDate = new Date();
		currentDate.setHours(currentDate.getHours() + 3);
		gameManager.DogManager.DogData.DogToyExpireDate = currentDate;
	}

	IsDogToyActivated()
	{ 
		return new Date(gameManager.DogManager.DogData.DogToyExpireDate) > new Date();
	}

}