"use client";

import { useEffect, useRef, useState } from "react";
import { canAutoPeek, gridColumns, gridTilt, liftFor, nearestTile } from "@/lib/anim/grid";
import { useMotionOk } from "@/lib/anim/useMotionOk";
import { MODULES } from "@/lib/eoffice/modules";

const HOT_RADIUS = 70;
const IDLE_MS = 1500;

export function ModuleGrid3D() {
  const motionOk = useMotionOk();
  const wrapRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [cols, setCols] = useState<2 | 3 | 5>(5);
  const [active, setActive] = useState<number | null>(null);
  const [peek, setPeek] = useState<{ left: number; top: number } | null>(null);
  const pinned = useRef(false); // true saat modul dipilih lewat ketukan/fokus

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(([e]) => setCols(gridColumns(e.contentRect.width)));
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Letakkan kartu keterangan di atas (atau di bawah) ubin yang aktif.
  useEffect(() => {
    const wrap = wrapRef.current;
    const tile = active === null ? null : tileRefs.current[active];
    if (!wrap || !tile) {
      setPeek(null);
      return;
    }
    const w = wrap.getBoundingClientRect();
    const b = tile.getBoundingClientRect();
    const width = 240;
    let top = b.top - w.top - 86;
    if (top < 0) top = b.bottom - w.top + 10;
    const left = Math.min(w.width - width, Math.max(0, b.left - w.left + b.width / 2 - width / 2));
    setPeek({ left, top });
  }, [active, cols]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const grid = gridRef.current;
    if (!wrap || !grid) return;

    const tilt = motionOk && cols === 5;
    let pointer: { x: number; y: number } | null = null;
    let lastMove = -Infinity;
    let angle = 0;
    let raf = 0;
    let visible = true;
    let lastHot = -1;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    function apply(x: number, y: number, fromPointer: boolean) {
      const w = wrap!.getBoundingClientRect();
      wrap!.style.setProperty("--x", `${x}px`);
      wrap!.style.setProperty("--y", `${y}px`);
      if (tilt) {
        const g = grid!.getBoundingClientRect();
        const nx = (x + w.left - (g.left + g.width / 2)) / g.width;
        const ny = (y + w.top - (g.top + g.height / 2)) / g.height;
        const { rx, ry } = gridTilt(nx, ny);
        grid!.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      } else {
        grid!.style.transform = "";
      }
      const centers = tileRefs.current.map((t) => {
        const b = t!.getBoundingClientRect();
        return { cx: b.left - w.left + b.width / 2, cy: b.top - w.top + b.height / 2 };
      });
      centers.forEach((c, i) => {
        const t = tileRefs.current[i]!;
        const d = Math.hypot(c.cx - x, c.cy - y);
        const z = tilt ? liftFor(d) : 0;
        t.style.transform = z ? `translateZ(${z.toFixed(1)}px)` : "";
        t.dataset.lit = String(d < 150);
      });
      if (pinned.current) return;
      const near = nearestTile(centers, x, y);
      const hot = near.dist < HOT_RADIUS && canAutoPeek(cols, fromPointer) ? near.index : -1;
      if (hot !== lastHot) {
        lastHot = hot;
        setActive(hot === -1 ? null : hot);
      }
    }

    function loop(now: number) {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (pointer && now - lastMove < IDLE_MS) return;
      if (pointer) pointer = null;
      angle += 0.008;
      const w = wrap!.getBoundingClientRect();
      apply(w.width * 0.5 + Math.cos(angle) * w.width * 0.36, w.height * 0.5 + Math.sin(angle * 1.7) * w.height * 0.38, false);
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const w = wrap!.getBoundingClientRect();
      pointer = { x: e.clientX - w.left, y: e.clientY - w.top };
      lastMove = performance.now();
      pinned.current = false;
      apply(pointer.x, pointer.y, true);
    }

    if (motionOk) {
      wrap.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    } else {
      tileRefs.current.forEach((t) => {
        if (t) {
          t.style.transform = "";
          t.dataset.lit = "true";
        }
      });
      grid.style.transform = "";
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      wrap.removeEventListener("pointermove", onMove);
    };
  }, [motionOk, cols]);

  function pick(i: number) {
    pinned.current = true;
    setActive(i);
  }

  const current = active === null ? null : MODULES[active];

  return (
    <div
      ref={wrapRef}
      className="relative [--x:50%] [--y:40%]"
      onPointerLeave={() => {
        if (!pinned.current) setActive(null);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-3xl opacity-80"
        style={{ background: "radial-gradient(300px circle at var(--x) var(--y), color-mix(in oklab, var(--accent) 14%, transparent), transparent 70%)" }}
      />
      <div className="relative [perspective:1100px]">
        <div
          ref={gridRef}
          className="grid gap-2 transition-transform duration-300 ease-out [transform-style:preserve-3d]"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {MODULES.map((m, i) => (
            <button
              key={m.name}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              type="button"
              data-lit="false"
              data-hot={String(active === i)}
              onClick={() => pick(i)}
              onFocus={() => pick(i)}
              onBlur={() => {
                pinned.current = false;
              }}
              className="group relative min-h-16 rounded-md border border-line bg-surface/90 px-3 py-2.5 text-left text-[13px] leading-snug text-dim transition-[transform,color,border-color] duration-300 ease-out [transform-style:preserve-3d] data-[lit=true]:border-line-strong data-[lit=true]:text-heading data-[hot=true]:border-accent"
            >
              <span className="mb-1.5 block font-mono text-[10px] text-dim group-data-[lit=true]:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              {m.name}
              <span className="sr-only">: {m.desc}</span>
            </button>
          ))}
        </div>
      </div>
      {current && peek && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 w-60 rounded-md border border-line-strong bg-surface px-3 py-2.5 text-[13px] leading-snug text-muted shadow-[0_18px_40px_-16px_var(--shadow)]"
          style={{ left: peek.left, top: peek.top }}
        >
          <b className="mb-0.5 block font-semibold text-heading">{current.name}</b>
          {current.desc}
        </div>
      )}
    </div>
  );
}
