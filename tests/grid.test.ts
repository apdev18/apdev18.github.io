import { describe, expect, it } from "vitest";
import { MODULES } from "@/lib/eoffice/modules";
import { canAutoPeek, gridColumns, gridTilt, liftFor, nearestTile } from "@/lib/anim/grid";

describe("e-Office modules", () => {
  it("lists all 21 modules with a description each", () => {
    expect(MODULES).toHaveLength(21);
    for (const m of MODULES) expect(m.desc.length).toBeGreaterThan(0);
  });
});

describe("grid math", () => {
  it("finds the tile whose center is closest to the pointer", () => {
    const tiles = [
      { cx: 0, cy: 0 },
      { cx: 100, cy: 0 },
      { cx: 50, cy: 80 },
    ];
    expect(nearestTile(tiles, 90, 10)).toEqual({ index: 1, dist: Math.hypot(10, 10) });
    expect(nearestTile(tiles, 52, 70).index).toBe(2);
  });

  it("lifts the tile fully at the pointer and not at all beyond the radius", () => {
    expect(liftFor(0)).toBe(46);
    expect(liftFor(190)).toBe(0);
    expect(liftFor(500)).toBe(0);
    expect(liftFor(95)).toBeCloseTo(23);
  });

  it("uses 2, 3 or 5 columns by available width", () => {
    expect(gridColumns(360)).toBe(2);
    expect(gridColumns(560)).toBe(3);
    expect(gridColumns(660)).toBe(5);
    expect(gridColumns(1100)).toBe(5);
  });

  it("tilts 14 degrees around Y and 12 around X across the full range", () => {
    expect(gridTilt(0.5, 0.5)).toEqual({ ry: 7, rx: -6 });
    expect(gridTilt(0, 0)).toEqual({ ry: 0, rx: 0 });
  });
});

describe("auto description card", () => {
  it("cycles on its own without a mouse when the grid has 3 or 5 columns (projector)", () => {
    expect(canAutoPeek(3, false)).toBe(true);
    expect(canAutoPeek(5, false)).toBe(true);
  });

  it("stays off on 2-column phones unless the pointer drives it", () => {
    expect(canAutoPeek(2, false)).toBe(false);
    expect(canAutoPeek(2, true)).toBe(true);
  });
});
