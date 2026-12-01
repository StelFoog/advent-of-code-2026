import { input } from "../src/inputManager";

const nums = input.split("\n").map(Number);
const common: Record<number, number> = {};
for (const num of nums) {
	common[num] = (common[num] || 0) + 1;
}

const ordered = Object.entries(common)
	.sort((a, b) => b[1] - a[1])
	.map(([num]) => Number(num));
console.log(ordered[0] * ordered[1] * ordered[2]);
