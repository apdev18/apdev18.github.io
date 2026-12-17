"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { PointerState } from "@/lib/anim/loop";

export function TiltPhoto({
  alt,
  motionOk,
  pointer,
}: {
  alt: string;
  motionOk: boolean;
  pointer: RefObject<PointerState | null>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOk) return;
    let raf = 0;
    let a = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const p = pointer.current;
      if (p && performance.now() - p.at < 1500) {
        el.style.transform = `rotateY(${(p.nx * 18).toFixed(2)}deg) rotateX(${(-p.ny * 12).toFixed(2)}deg)`;
      } else {
        a += 0.012;
        el.style.transform = `rotateY(${(Math.cos(a) * 7).toFixed(2)}deg) rotateX(${(Math.sin(a * 1.3) * 4).toFixed(2)}deg)`;
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [motionOk, pointer]);

  return (
    <div className="[perspective:900px]">
      <div
        ref={ref}
        className="overflow-hidden rounded-xl border border-line-strong shadow-[0_30px_60px_-20px_var(--shadow)] transition-transform duration-200 ease-out"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, gambar sudah dioptimasi manual */}
        <img src="/img/alga.webp" alt={alt} width={490} height={640} className="block h-auto w-full" fetchPriority="high" />
      </div>
    </div>
  );
}
