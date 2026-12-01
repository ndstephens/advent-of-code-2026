import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

// Example from the puzzle. Counts: 57 ×6, 43 ×5, 76 ×4, 78 ×3, 45 ×2, 55 ×1
const example = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`.trim();

describe("Day 01: Dusty Shed", () => {
  describe("part 1", () => {
    it("gives 186276 for the example list from the puzzle", () => {
      expect(part1(example)).toBe(186276);
    });

    it("multiplies the IDs themselves, not their counts", () => {
      // 9 ×3, 5 ×2, 2 ×1 -> 9 * 5 * 2 = 90 (multiplying the counts would give 6)
      expect(part1(["9", "5", "9", "2", "5", "9"].join("\n"))).toBe(90);
    });

    it("ignores IDs below the top three", () => {
      // 1 ×4, 2 ×3, 3 ×2, 100 ×1 -> 1 * 2 * 3 = 6
      expect(part1("1\n1\n1\n1\n2\n2\n2\n3\n3\n100")).toBe(6);
    });
  });

  describe("part 2", () => {
    it("gives 193050 for the example list from the puzzle", () => {
      expect(part2(example)).toBe(193050);
    });

    it("multiplies only the three IDs that appear least often", () => {
      // 100 ×4, 2 ×3, 3 ×2, 5 ×1 -> 2 * 3 * 5 = 30
      expect(part2("100\n100\n100\n100\n2\n2\n2\n3\n3\n5")).toBe(30);
    });
  });
});
