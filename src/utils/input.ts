import { readFileSync } from "node:fs";

/** Read a file and strip the trailing newline. */
export function readInput(path: string): string {
  return readFileSync(path, "utf8").replace(/\r\n/g, "\n").trimEnd();
}

/** Split input into lines. */
export const lines = (input: string): string[] => input.split("\n");

/** Split a string into an array of its individual characters. */
export const chars = (s: string): string[] => [...s];

/** Split input into blank-line separated blocks. */
export const blocks = (input: string): string[] => input.split("\n\n");

/** Pull every integer (including negatives) out of a string. */
export const ints = (s: string): number[] => (s.match(/-?\d+/g) ?? []).map(Number);

/** Turn input into a 2D grid of characters. */
export const grid = (input: string): string[][] => lines(input).map((l) => [...l]);
