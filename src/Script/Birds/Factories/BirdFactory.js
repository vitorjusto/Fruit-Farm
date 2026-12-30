import { gameManager } from "../../../App"
import Bird from "../Entities/Bird";
import { TreeBranchUpgradeBehaviorBirdSpawn } from "../../Tree/Functions/TreeBranchUpgradeBehavior";

const BIRD_IMAGES = [`/assets/Birds/BlueBird.png`, 
					 `/assets/Birds/RedBird.png`, 
					 `/assets/Birds/GreenBird.png`, 
					 `/assets/Birds/PinkBird.png`, 
					 `/assets/Birds/YellowBird.png`, 
					 `/assets/Birds/OrangeBird.png`
			]

const SMALL_BIRD_IMAGES = [`/assets/Birds/RedSmallBird.png`,
						   `/assets/Birds/BlueSmallBird.png`,
						   `/assets/Birds/GreenSmallBird.png`,
						   `/assets/Birds/PinkSmallBird.png`,
						   `/assets/Birds/YellowSmallBird.png`,
						   `/assets/Birds/OrangeSmallBird.png`,
			]

export function SpawnBird(birdHp, branchUpgradeId, rewardAmount, isImprisoned)
{
	var birdManager = gameManager.BirdManager;

	var xspeed = (150 + (Math.random() * 300)) * (Math.random() > 0.5? 1: -1) * birdManager.BirdData.SpeedModifier
	var x = xspeed < 0?birdManager.canvas.width + 120:-120

	var yspeed = ((40 * Math.random()) - 20 ) * birdManager.BirdData.SpeedModifier
	var y = 100 + (Math.random() * 200)

	const bird = new Bird(birdManager.context,
									birdManager.canvas,
									x, 
									y, 
									xspeed, 
									yspeed, 
									BIRD_IMAGES[Math.floor(Math.random() * BIRD_IMAGES.length)],
									birdHp,
									branchUpgradeId,
									rewardAmount,
									isImprisoned
							)

	TreeBranchUpgradeBehaviorBirdSpawn(bird)
	birdManager.Birds.push(bird)
}


export function SpawnSmallBirds(x, y, rewardAmount)
{
	var birdManager = gameManager.BirdManager;

	for (let index = 0; index < 3; index++) 
	{
		var xspeed = (150 + (Math.random() * 300)) * (Math.random() > 0.5? 1: -1)
		var yspeed = ((40 * Math.random()) - 20 )
		
		gameManager.BirdManager.Birds.push(new Bird(birdManager.context,
													birdManager.canvas,
													x, 
													y, 
													xspeed, 
													yspeed, 
													SMALL_BIRD_IMAGES[Math.floor(Math.random() * SMALL_BIRD_IMAGES.length)],
													1,
													1,
													rewardAmount,
													false
													))
	}
}