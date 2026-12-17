"use client";

/** Penunggu yang berhenti saat tab tersembunyi dan bisa dibatalkan. */
export function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    let left = ms;
    let last = performance.now();
    const tick = () => {
      if (signal.aborted) return reject(signal.reason);
      const now = performance.now();
      if (!document.hidden) left -= now - last;
      last = now;
      if (left <= 0) resolve();
      else id = window.setTimeout(tick, Math.min(left, 120));
    };
    let id = window.setTimeout(tick, Math.min(ms, 120));
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });
}

/** Menjalankan fungsi async sampai komponen dilepas; error karena abort diabaikan. */
export function runUntilAbort(fn: (signal: AbortSignal) => Promise<void>): () => void {
  const ctrl = new AbortController();
  fn(ctrl.signal).catch((e) => {
    if (!ctrl.signal.aborted) console.error(e);
  });
  return () => ctrl.abort();
}

export type PointerState = { nx: number; ny: number; at: number };
