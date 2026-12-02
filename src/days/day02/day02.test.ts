import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

describe("Day 02: Fulminating Farmland", () => {
  describe("part 1", () => {
    // Waypoints repeat as: r o y g b v. The robot starts on red.
    it("gives 16 for the example program obbvb", () => {
      expect(part1("obbvb")).toBe(16);
    });

    it("gives 11 for roygbv", () => {
      expect(part1("roygbv")).toBe(11);
    });

    it("gives 30 for vbgyor", () => {
      expect(part1("vbgyor")).toBe(30);
    });

    it("gives 35 for vvvvvv", () => {
      expect(part1("vvvvvv")).toBe(35);
    });

    it("travels a full lap of 6 when the next color is the one it's standing on", () => {
      // red -> red is 6, not 0
      expect(part1("r")).toBe(6);
    });

    it("wraps around the end of the pattern", () => {
      // red -> violet is 5, then violet -> red is 1
      expect(part1("vr")).toBe(6);
    });
  });

  describe("part 2", () => {
    // Each move should be the furthest one still available. Only the letters
    // (not their original order) matter, since the program gets rearranged.
    it("gives 32 for the example program rybryb", () => {
      expect(part2("rybryb")).toBe(32);
    });

    it("gives 33 for vrvbvg", () => {
      expect(part2("vrvbvg")).toBe(33);
    });

    it("gives 55 for groovyyoyo", () => {
      expect(part2("groovyyoyo")).toBe(55);
    });

    it("gives 103 for roygbvroygbvroygbv", () => {
      expect(part2("roygbvroygbvroygbv")).toBe(103);
    });

    it("gives the same answer however the original program is ordered", () => {
      expect(part2("bbyyrr")).toBe(part2("rybryb"));
    });

    it("handles a single instruction", () => {
      // red -> orange is 1
      expect(part2("o")).toBe(1);
    });
  });
});
