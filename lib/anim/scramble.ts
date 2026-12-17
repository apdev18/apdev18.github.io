const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_";
export const FRAMES_PER_LETTER = 3;

/** Satu frame efek huruf acak: huruf ke-i terkunci setelah frame i*3; spasi selalu tetap. */
export function scrambleFrame(final: string, frame: number, rand: () => number): { text: string; locked: boolean[] } {
  const lockCount = Math.floor(frame / FRAMES_PER_LETTER);
  const locked = [...final].map((ch, i) => ch === " " || i < lockCount);
  const text = [...final].map((ch, i) => (locked[i] ? ch : POOL[Math.floor(rand() * POOL.length)])).join("");
  return { text, locked };
}
