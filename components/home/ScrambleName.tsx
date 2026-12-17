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
        <span aria-hidden="true">
          {[...frame.text].map((ch, i) => (
            <span key={i} className={frame.locked[i] ? undefined : "text-accent"}>
              {ch}
            </span>
          ))}
        </span>
      ) : (
        name
      )}
    </h1>
  );
}
