import { input } from "../src/inputManager";

const codes = input.split("\n");

let instructs = 0;
for (const code of codes) {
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
			instructs += i;
			break;
		}
	}
}
console.log(instructs);
