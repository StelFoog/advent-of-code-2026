import elf from "elf-help";
import { input } from "../src/inputManager";

type Btn = {
	act: "app" | "mul" | "div" | "flip" | "oct" | "bksp";
	one?: number;
	two?: number;
};

const btns = input.split(" ").map<Btn>((btn) => {
	if (btn === "[oct]") return { act: "oct" };
	if (btn === "[bksp]") return { act: "bksp" };
	if (/\[\d\]/.test(btn)) return { act: "app", one: Number(btn[1]) };
	if (/\[\*\d\]/.test(btn)) return { act: "mul", one: Number(btn[2]) };
	if (/\[\/\d\]/.test(btn)) return { act: "div", one: Number(btn[2]) };
	return { act: "flip", one: Number(btn[1]), two: Number(btn[4]) };
});

const reachable = new Set([0]);

function press(btn: Btn, val = 0, past: number[] = []) {
	if (btn.act === "app") {
		val = val * 10 + (btn.one ?? 0);
	} else if (btn.act === "mul") {
		val *= btn.one!;
	} else if (btn.act === "div") {
		val = Math.floor(val / btn.one!);
	} else if (btn.act === "flip") {
		val = Number(val.toString().replaceAll(btn.one!.toString(), btn.two!.toString()));
	} else if (btn.act === "oct") {
		val = Number(val.toString(8));
	} else if (btn.act === "bksp") {
		val = Math.floor(val / 10);
	}

	reachable.add(val);
	past.push(val);
	if (past.length < 3) {
		for (const nextBtn of btns) {
			press(nextBtn, val, [...past]);
		}
	}
}

for (const btn of btns) {
	press(btn);
}

console.log(elf.sum(...Array.from(reachable)));
