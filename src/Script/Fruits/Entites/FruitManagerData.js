import Rectangle from "../../Shareds/ValueObjects/Rectangle"

export default class FruitManagerData
{
	// * Areas where the fruits can spawn (x, y, width, height), the whole fruit sprite stays inside of the area
	SpawnAreas = [
		new Rectangle(520, 200, 160, 190),
		new Rectangle(480, 235, 240, 130),
	]
}
