import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run new <day>   (e.g. npm run new 1)");
  process.exit(1);
}

const dd = String(day).padStart(2, "0");
const dir = join(here, "..", "src", "days", `day${dd}`);
if (existsSync(dir)) {
  console.error(`day${dd} already exists at ${dir}`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });
const tpl = (f: string) => readFileSync(join(here, "template", f), "utf8");
writeFileSync(join(dir, "index.ts"), tpl("index.ts"));
writeFileSync(join(dir, `day${dd}.test.ts`), tpl("dayXX.test.ts").replaceAll("XX", dd));
writeFileSync(join(dir, "input.txt"), "");

console.log(`Created src/days/day${dd}/`);
console.log(`  1. Paste your input into src/days/day${dd}/input.txt`);
console.log(`  2. Paste the example into day${dd}.test.ts`);
console.log(`  3. npm test day${dd}   then   npm run day ${day}`);
