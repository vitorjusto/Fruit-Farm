import RewardPopup from '../Shareds/Entities/RewardPopup'
import { ConvertIntegerNumber, ConvertMoneyNumber } from '../Shareds/Functions/NumberConverter'

const MONEY_IMAGE = `/assets/Money.png`
const MAX_X_OFFSET = 30//How far from the target the popup can appear, to the left or to the right
const POPUP_WIDTH = 130

export default class RewardPopupManager
{
	Popups = []
	Images = {}

	constructor(context, canvas)
	{
		this.context = context
		this.canvas = canvas
	}

	ShowMoney(x, y, amount)
	{
		if(amount > 0)
			this.ShowPopup(x, y, ConvertMoneyNumber(amount), MONEY_IMAGE)
	}

	ShowSeed(x, y, amount, imagePath)
	{
		this.ShowPopup(x, y, ConvertIntegerNumber(amount), imagePath)
	}

	ShowPopup(x, y, text, imagePath)
	{
		const randomX = x + ((Math.random() * 2) - 1) * MAX_X_OFFSET
		const visibleX = Math.max(0, Math.min(randomX, this.canvas.width - POPUP_WIDTH))

		this.Popups.push(new RewardPopup(this.context, visibleX, y, text, this.GetImage(imagePath)))
	}

	GetImage(imagePath)
	{
		if(!this.Images[imagePath])
		{
			this.Images[imagePath] = new Image()
			this.Images[imagePath].src = imagePath
		}

		return this.Images[imagePath]
	}

	Update(deltaTime)
	{
		this.Popups.forEach(popup => {
			popup.Update(deltaTime)
		});

		this.Popups = this.Popups.filter(popup => !popup.queueDespawn)
	}
}
