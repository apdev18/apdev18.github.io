import { describe, expect, it } from "vitest";
import { getDict } from "@/lib/i18n";

function keyPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) return [prefix + "[]"];
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) =>
      keyPaths(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

function allStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(allStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(allStrings);
  return [];
}

describe("dictionaries", () => {
  const id = getDict("id");
  const en = getDict("en");

  it("have identical key paths in both languages", () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(id).sort());
    expect(en.skills.groups.length).toBe(id.skills.groups.length);
  });

  it("cycle the three roles in the same order", () => {
    const roles = ["Front End Developer", "Back End Developer", "FullStack Developer"];
    expect(id.hero.roles).toEqual(roles);
    expect(en.hero.roles).toEqual(roles);
  });

  it("mark the Indonesian-only project page on the English home", () => {
    expect(en.project.langNote).toBe("in Indonesian");
    expect(id.project.langNote).toBeNull();
  });

  it("contain no em dash", () => {
    for (const s of [...allStrings(id), ...allStrings(en)]) expect(s).not.toContain("—");
  });
});

describe("alternates", () => {
  it("point each home to itself and to its translation", async () => {
    const { alternates } = await import("@/lib/i18n");
    expect(alternates("id")).toEqual({ canonical: "/", languages: { id: "/", en: "/en/" } });
    expect(alternates("en")).toEqual({ canonical: "/en/", languages: { id: "/", en: "/en/" } });
  });
});
