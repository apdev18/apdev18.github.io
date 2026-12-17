export type TileCenter = { cx: number; cy: number };

export function nearestTile(tiles: TileCenter[], x: number, y: number): { index: number; dist: number } {
  let index = -1;
  let dist = Infinity;
  tiles.forEach((t, i) => {
    const d = Math.hypot(t.cx - x, t.cy - y);
    if (d < dist) {
      dist = d;
      index = i;
    }
  });
  return { index, dist };
}

/** Seberapa jauh (px, sumbu Z) sebuah ubin terangkat menurut jaraknya ke kursor. */
export function liftFor(dist: number, radius = 190, maxZ = 46): number {
  return Math.max(0, 1 - dist / radius) * maxZ;
}

export function gridColumns(width: number): 2 | 3 | 5 {
  if (width < 480) return 2;
  if (width < 620) return 3;
  return 5;
}

/** nx, ny: posisi kursor relatif ke pusat grid, -0.5..0.5. */
export function gridTilt(nx: number, ny: number): { rx: number; ry: number } {
  return { ry: nx * 14 + 0, rx: -ny * 12 + 0 };
}

/** Kartu keterangan boleh berganti sendiri (tanpa mouse, misal di proyektor) bila grid 3+ kolom. */
export function canAutoPeek(cols: number, fromPointer: boolean): boolean {
  return fromPointer || cols >= 3;
}
