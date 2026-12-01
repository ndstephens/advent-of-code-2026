# Advent of Code 2026 (TypeScript)

## Commands

| Command | What it does |
| --- | --- |
| `npm run create-day 1` | Create the folder for day 1 |
| `npm run check-example 1` | Test your day 1 code against the example data |
| `npm run check-example:watch 1` | Same, re-running every time you save |
| `npm run solve-my-input 1` | Run your code on your `input.txt` and print the answers |
| `npm run solve-my-input 1 2` | Same, part 2 only |
| `npm run check-all-examples` | Test every day against its examples |
| `npm run typecheck` | Check for TypeScript errors |

## Daily workflow

1. `npm run create-day <day>`
2. Paste the puzzle text into `src/days/dayNN/puzzle.md` and ask Claude to set up the day. Claude reads it and writes the example tests.
3. Paste your puzzle input into `src/days/dayNN/input.txt`. Inputs and puzzle text are git-ignored, because AoC asks people not to share them.
4. Write `part1` in `index.ts` until `npm run check-example <day>` passes, then run `npm run solve-my-input <day>` and submit.
5. Once part 2 unlocks, add its text to `puzzle.md` and ask Claude to add the part 2 tests.

Helpers in `src/utils/input.ts`: `lines`, `blocks`, `ints`, `grid`.
