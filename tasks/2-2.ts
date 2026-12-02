import elf from "elf-help";
import { input } from "../src/inputManager";

const waypoints = "roygbv";
const count: Record<string, number> = {};
for (let i = 0; i < input.length; i++) {
	count[input[i]] = (count[input[i]] || 0) + 1;
}

const instructs = Object.keys(count);
const possibleOrders = elf.permutations(instructs);

let maxPos = 0;
for (const order of possibleOrders) {
	let pos = 0;
	for (const target of order) {
		while (true) {
			pos++;
			if (waypoints[pos % waypoints.length] === target) break;
		}
		pos += (count[target] - 1) * 6;
	}
	maxPos = Math.max(maxPos, pos);
}

console.log(maxPos);

// for (let i = 0; i < input.length; i++) {
// 	const target = input[i];
// 	while (true) {
// 		pos++;
// 		if (waypoints[pos % waypoints.length] === target) break;
// 	}
// }
