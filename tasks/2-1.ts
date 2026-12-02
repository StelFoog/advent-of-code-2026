import { input } from "../src/inputManager";

let pos = 0;

const waypoints = "roygbv";

for (let i = 0; i < input.length; i++) {
	const target = input[i];
	while (true) {
		pos++;
		if (waypoints[pos % waypoints.length] === target) break;
	}
}

console.log(pos);
