"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { PointerState } from "@/lib/anim/loop";
import type { Layer } from "@/lib/anim/roles";

const LAYERS: { key: Layer; z: number; num: string; items: string }[] = [
  { key: "db", z: 0, num: "03", items: "MySQL / MariaDB · Prisma" },
  { key: "server", z: 1, num: "02", items: "Next.js · TypeScript · zod" },
  { key: "ui", z: 2, num: "01", items: "React · Tailwind CSS" },
];

export function LayerStack({
  layers,
  motionOk,
  pointer,
  names,
}: {
  names: Record<Layer, string>;
  layers: Layer[];
  motionOk: boolean;
  pointer: RefObject<PointerState | null>;
}) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!motionOk) {
      refs.current.forEach((el, i) => el && (el.style.transform = `translateZ(${LAYERS[i].z * 40}px)`));
      return;
    }
    let raf = 0;
    let t = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      t += 0.02;
      const p = pointer.current;
      const fresh = p && performance.now() - p.at < 1500;
      const gap = fresh ? 20 + Math.min(1, Math.max(0, p.nx + 0.2) / 0.5) * 50 : 20 + (Math.sin(t) + 1) * 25;
      refs.current.forEach((el, i) => el && (el.style.transform = `translateZ(${(LAYERS[i].z * gap).toFixed(1)}px)`));
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [motionOk, pointer]);

  return (
    <div aria-hidden="true" className="relative h-[300px] w-[230px] [perspective:900px]">
      <div className="relative h-full w-full [transform:rotateX(55deg)_rotateZ(-35deg)] [transform-style:preserve-3d]">
        {LAYERS.map((l, i) => {
          const on = layers.includes(l.key);
          return (
            <div
              key={l.key}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`absolute top-[70px] left-0 h-[130px] w-[200px] rounded-[10px] border bg-surface/95 p-3 text-xs transition-[border-color,color,box-shadow] duration-500 ${
                on
                  ? "border-accent text-heading shadow-[0_0_0_1px_color-mix(in_oklab,var(--accent)_30%,transparent),0_0_28px_-6px_color-mix(in_oklab,var(--accent)_45%,transparent)]"
                  : "border-line text-dim"
              }`}
            >
              <b className={`mb-1 block font-mono text-[10px] ${on ? "text-accent" : "text-dim"}`}>
                {l.num} · {names[l.key].toUpperCase()}
              </b>
              {l.items}
            </div>
          );
        })}
      </div>
    </div>
  );
}
