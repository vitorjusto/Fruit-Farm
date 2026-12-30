import { gameManager } from "../../../App"
import BirdPerch from "../../Birds/Entities/BirdPerch"

const NEST_DURATION = 10//in Seconds

export function TreeBranchUpgradeBehaviorBirdSpawn(bird)
{
	if(gameManager.treeManager.TreeData.BranchUpgradeId == 5)//More Nests: Birds land on the tree and stay there for a while
	{
		const point = GetFreePerchPoint()

		if(point)
			bird.Perch = new BirdPerch(bird, point, NEST_DURATION)
	}
}

// * Only one bird per point
function GetFreePerchPoint()
{
	const usedPoints = gameManager.BirdManager.Birds
		.filter(bird => bird.Perch && !bird.Perch.Finished)
		.map(bird => bird.Perch.Point)

	const freePoints = gameManager.treeManager.PerchPoints.filter(point => !usedPoints.includes(point))

	return freePoints[Math.floor(Math.random() * freePoints.length)]
}
