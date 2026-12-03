import { input } from "../src/inputManager";

const map = input.split("\n");

let count = 0;
for (let y = 0; y < map.length; y++) {
	for (let x = 0; x < map[y].length; x++) {
		if (map[y][x] !== "#") continue;
		for (let dx = 1; x + dx < map[y].length; dx++) {
			for (let dy = 0; y + dy < map.length; dy++) {
				if (
					map[y + dy]?.[x + dx] === "#" &&
					map[y + dy + dx]?.[x + dx - dy] === "#" &&
					map[y + dx]?.[x - dy] === "#"
				)
					count++;
			}
		}
	}
}
console.log(count);
