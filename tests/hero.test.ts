import { describe, expect, it } from "vitest";
import { CODE } from "@/lib/anim/codeLines";
import { REDUCED_STATE, ROLE_LAYERS, roleTimeline } from "@/lib/anim/roles";
import { scrambleFrame } from "@/lib/anim/scramble";

const rand = () => 0.5;

describe("scrambleFrame", () => {
  it("shows the exact name once every letter is locked", () => {
    const f = scrambleFrame("Alga Prananda", 999, rand);
    expect(f.text).toBe("Alga Prananda");
    expect(f.locked.every(Boolean)).toBe(true);
  });

  it("locks nothing at frame 0 but keeps the space", () => {
    const f = scrambleFrame("Alga Prananda", 0, rand);
    expect(f.locked.filter((l, i) => "Alga Prananda"[i] !== " " && l)).toHaveLength(0);
    expect(f.text[4]).toBe(" ");
    expect(f.text).toHaveLength("Alga Prananda".length);
  });

  it("locks one more letter every 3 frames", () => {
    expect(scrambleFrame("Alga", 6, rand).text.slice(0, 2)).toBe("Al");
  });
});

describe("roles", () => {
  it("map each role to the layers it lights", () => {
    expect(ROLE_LAYERS["Front End Developer"]).toEqual(["ui"]);
    expect(ROLE_LAYERS["Back End Developer"]).toEqual(["server", "db"]);
    expect(ROLE_LAYERS["FullStack Developer"]).toEqual(["ui", "server", "db"]);
  });

  it("hold FullStack longest", () => {
    const tl = roleTimeline(["Front End Developer", "Back End Developer", "FullStack Developer"]);
    expect(tl.map((s) => s.holdMs)).toEqual([2200, 2200, 3600]);
  });

  it("show everything lit and still when motion is reduced", () => {
    expect(REDUCED_STATE.role).toBe("FullStack Developer");
    expect(REDUCED_STATE.layers).toHaveLength(3);
  });
});

describe("code columns", () => {
  it("have plain-text tokens for all three layers", () => {
    for (const layer of ["ui", "server", "db"] as const) {
      expect(CODE[layer].length).toBeGreaterThan(8);
      for (const line of CODE[layer]) for (const tok of line) expect(tok.t).not.toMatch(/<\/?span/);
    }
  });
});
