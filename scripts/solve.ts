import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readInput } from "../src/utils/input.ts";

const here = dirname(fileURLToPath(import.meta.url));
const day = Number(process.argv[2]);
const only = process.argv[3]; // optional: "1" or "2"
if (!Number.isInteger(day)) {
  console.error("Usage: npm run solve-my-input <day> [part]   (e.g. npm run solve-my-input 1 2)");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const dir = join(here, "..", "src", "days", `day${dd}`);
if (!existsSync(dir)) {
  console.error(`No solution for day ${day}. Run: npm run create-day ${day}`);
  process.exit(1);
}

const input = readInput(join(dir, "input.txt"));
if (!input) {
  console.error(`src/days/day${dd}/input.txt is empty. Paste your puzzle input into it.`);
  process.exit(1);
}

const mod = await import(pathToFileURL(join(dir, "index.ts")).href);
console.log(`Day ${day}`);
for (const part of [1, 2] as const) {
  if (only && Number(only) !== part) continue;
  const start = performance.now();
  const answer = await mod[`part${part}`](input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`  Part ${part}: ${answer}   (${ms} ms)`);
}
