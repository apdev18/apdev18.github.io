export type Layer = "ui" | "server" | "db";

export const ROLE_LAYERS: Record<string, Layer[]> = {
  "Front End Developer": ["ui"],
  "Back End Developer": ["server", "db"],
  "FullStack Developer": ["ui", "server", "db"],
};

export const TYPE_MS = 70;
export const DELETE_MS = 30;

export function roleTimeline(roles: string[]): { role: string; holdMs: number }[] {
  return roles.map((role) => ({ role, holdMs: role.startsWith("FullStack") ? 3600 : 2200 }));
}

export const REDUCED_STATE: { role: string; layers: Layer[] } = {
  role: "FullStack Developer",
  layers: ["ui", "server", "db"],
};
