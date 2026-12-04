import { input } from "../src/inputManager";

const code = input.split("\n").join("");

for (let i = 1; i <= code.length; i++) {
	const inst = code.slice(0, i).split("");
	let j: number;
	for (j = i; j < code.length; j++) {
		const char = code[j];
		const pos = (j - i) % inst.length;
		if (char === "?" || char === inst[pos]) continue;
		if (inst[pos] !== "?") break;
		inst[pos] = char;
	}
	if (j === code.length) {
		console.log(i);
		break;
	}
}
