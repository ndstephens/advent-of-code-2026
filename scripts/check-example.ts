// Runs one day's tests (your code against example data). Usage: <day> [--watch] [vitest options]
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const args = process.argv.slice(2);
const watch = args[0] === "--watch";
if (watch) args.shift();

const [dayArg, ...rest] = args;
const day = Number(dayArg);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run check-example <day>   (e.g. npm run check-example 1)");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const file = `src/days/day${dd}/day${dd}.test.ts`;
if (!existsSync(file)) {
  console.error(`Day ${day} isn't set up yet. Run: npm run create-day ${day}`);
  process.exit(1);
}

const result = spawnSync("vitest", [watch ? "watch" : "run", file, ...rest], { stdio: "inherit" });
process.exit(result.status ?? 1);
