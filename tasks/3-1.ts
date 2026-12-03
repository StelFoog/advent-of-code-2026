import { input } from "../src/inputManager";

const map = input.split("\n");

let count = 0;
for (let s = 1; s < map.length; s++) {
	for (let y = 0; y + s < map.length; y++) {
		for (let x = 0; x + s < map[y].length; x++) {
			const [w, h] = [x + s, y + s];
			if (map[y][x] === "#" && map[y][w] === "#" && map[h][x] === "#" && map[h][w] === "#") count++;
		}
	}
}
console.log(count);
