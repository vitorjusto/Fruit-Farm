import BranchUpgradeCollection from '../Entities/BranchUpgradeCollection'
import BranchUpgrade from '../Entities/BranchUpgrade'

export function ChangeDogBranchUpgrade(dogManager, id)
{
	dogManager.BranchUpgradeId = id
	dogManager.BranchUpgrade = null;

	// if(id == 2)//More BIG
	// {
	// 	fruitSpawner.MaxSpawnCooldown *= 3
	// 	fruitSpawner.MaxSize /= 2
	// 	fruitSpawner.SellingPrice *= 3
	// }else if(id == 3)//More Delicius
	// {
	// 	fruitSpawner.SellingPrice *= 1.5
	// 	fruitSpawner.UpgradePrice *= 1.5
	// }else if(id == 4)//More Genetic
	// {
	// 	fruitSpawner.MaxSpawnCooldown /= 1.5
	// 	fruitSpawner.MaxSize *= 2
	// 	fruitSpawner.SellingPrice /= 1.5
	// }
}

export function GetBranchUpgradeCollection(id)
{
	if(id == 1)
		return new BranchUpgradeCollection(
								new BranchUpgrade(2, "More Money", "Triples the amount of money but doubles the cooldown per click"),
								new BranchUpgrade(3, "More Friendly", "The amount of money given increases, but the maximum click per cooldown decreases."),
								new BranchUpgrade(4, "More Helpful", "It increases the amount of money given and the maximum amount per click, but the price for an upgrade also goes up."),
							)
}