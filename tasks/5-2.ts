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

const reachable = new Set<number>();

function press(val: number, btn: Btn) {
	if (btn.act === "app") {
		return val * 10 + (btn.one ?? 0);
	} else if (btn.act === "mul") {
		return val * btn.one!;
	} else if (btn.act === "div") {
		return Math.floor(val / btn.one!);
	} else if (btn.act === "flip") {
		return Number(val.toString().replaceAll(btn.one!.toString(), btn.two!.toString()));
	} else if (btn.act === "oct") {
		return Number(val.toString(8));
	} else if (btn.act === "bksp") {
		return Math.floor(val / 10);
	} else throw new Error(`Unknown action: ${btn.act}`);
}

function act(val = 0) {
	if (reachable.has(val)) return;
	reachable.add(val);
	for (const btn of btns) {
		const nextVal = press(val, btn);
		if (nextVal > 9999) continue;
		act(nextVal);
	}
}
act();

console.log(elf.sum(...Array.from(reachable)));
