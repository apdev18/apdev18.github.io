"use client";

import { useEffect, useState } from "react";
import { FRAMES_PER_LETTER, scrambleFrame } from "@/lib/anim/scramble";
import { useMotionOk } from "@/lib/anim/useMotionOk";
import { runUntilAbort, sleep } from "@/lib/anim/loop";

export function ScrambleName({ name }: { name: string }) {
  const motionOk = useMotionOk();
  const [frame, setFrame] = useState<{ text: string; locked: boolean[] } | null>(null);

  useEffect(() => {
    if (!motionOk) return;
    return runUntilAbort(async (signal) => {
      const total = name.length * FRAMES_PER_LETTER;
      for (let f = 0; f <= total; f++) {
        setFrame(scrambleFrame(name, f, Math.random));
        await sleep(28, signal);
      }
      setFrame(null);
    });
  }, [motionOk, name]);

  return (
    <h1 className="text-5xl leading-none font-semibold tracking-[-0.03em] text-heading sm:text-6xl" aria-label={name}>
      {frame ? (
        // Nama asli tetap memegang lebar baris; huruf acak ditumpuk di atasnya supaya tata letak tidak meloncat.
        <span className="relative inline-block" aria-hidden="true">
          <span className="invisible">{name}</span>
          <span className="absolute inset-0 overflow-hidden whitespace-nowrap">
            {[...frame.text].map((ch, i) => (
              <span key={i} className={frame.locked[i] ? undefined : "text-accent"}>
                {ch}
              </span>
            ))}
          </span>
        </span>
      ) : (
        name
      )}
    </h1>
  );
}
