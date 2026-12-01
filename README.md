# Advent of Code 2026 (TypeScript)

## Commands

| Command | What it does |
| --- | --- |
| `npm run new 1` | Create `src/days/day01/` from the template |
| `npm run day 1` | Run both parts on `input.txt` and print the answers with timings |
| `npm run day 1 2` | Run only part 2 |
| `npm test` | Run every day's example tests |
| `npm test day01` | Run one day's tests |
| `npm run test:watch day01` | Re-run tests whenever you save |
| `npm run typecheck` | Type-check everything |

## Daily workflow

1. `npm run new <day>`
2. Paste your puzzle input into `src/days/dayNN/input.txt`. It is git-ignored, because AoC asks people not to share inputs.
3. Paste the example input and expected answer into `dayNN.test.ts`.
4. Write `part1` in `index.ts` until the test passes, then run `npm run day <day>`.
5. Repeat for part 2. Remove `.skip` from the part 2 test first.

Helpers in `src/utils/input.ts`: `lines`, `blocks`, `ints`, `grid`.
