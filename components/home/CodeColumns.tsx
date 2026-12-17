"use client";

import { useEffect, useRef } from "react";
import { CODE, type Line } from "@/lib/anim/codeLines";
import { runUntilAbort, sleep } from "@/lib/anim/loop";
import type { Layer } from "@/lib/anim/roles";

const LINE_H = 21;
const MAX_LINES = 40;
const PREFILL = 26;
const COLS: { layer: Layer; num: string }[] = [
  { layer: "ui", num: "01" },
  { layer: "server", num: "02" },
  { layer: "db", num: "03" },
];
const TOKEN_COLOR = { kw: "var(--code-kw)", str: "var(--code-str)", type: "var(--code-type)", cm: "var(--dim)" };

function tokenSpan(t: Line[number], text = t.t): HTMLSpanElement {
  const s = document.createElement("span");
  s.textContent = text;
  if (t.k) s.style.color = TOKEN_COLOR[t.k];
  return s;
}

function fullLine(line: Line): HTMLDivElement {
  const d = document.createElement("div");
  d.style.height = `${LINE_H}px`;
  line.forEach((t) => d.appendChild(tokenSpan(t)));
  return d;
}

function Column({ layer, label, active, motionOk }: { layer: Layer; label: string; active: boolean; motionOk: boolean }) {
  const feedRef = useRef<HTMLDivElement>(null);
  const speed = useRef(1);
  useEffect(() => {
    speed.current = active ? 2.2 : 0.7;
  }, [active]);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    const lines = CODE[layer];
    feed.replaceChildren(...Array.from({ length: PREFILL }, (_, i) => fullLine(lines[i % lines.length])));
    if (!motionOk) return;

    return runUntilAbort(async (signal) => {
      for (let li = PREFILL; ; li++) {
        const line = lines[li % lines.length];
        const row = document.createElement("div");
        row.style.height = `${LINE_H}px`;
        feed.appendChild(row);
        if (feed.children.length > MAX_LINES) feed.firstElementChild?.remove();
        // Baris lama terdorong naik dengan halus.
        feed.style.transition = "none";
        feed.style.transform = `translateY(${LINE_H}px)`;
        void feed.offsetHeight;
        feed.style.transition = "transform .28s ease-out";
        feed.style.transform = "translateY(0)";

        const caret = document.createElement("span");
        caret.className = "caret";
        caret.style.cssText = "display:inline-block;width:7px;height:14px;vertical-align:-2px;background:var(--accent)";
        for (const tok of line) {
          const span = tokenSpan(tok, "");
          row.appendChild(span);
          row.appendChild(caret);
          for (const ch of tok.t) {
            span.textContent += ch;
            await sleep(((ch === " " ? 18 : 34) + Math.random() * 20) / speed.current, signal);
          }
        }
        caret.remove();
        await sleep(120 / speed.current, signal);
      }
    });
  }, [layer, motionOk]);

  return (
    <div
      className={`relative overflow-hidden transition-opacity duration-700 ${active ? "opacity-55" : "opacity-20"} max-md:opacity-15 ${layer === "ui" ? "" : "hidden md:block"}`}
    >
      <span
        className={`absolute top-20 left-0 z-10 font-mono text-[10px] tracking-wider text-accent transition-opacity duration-700 ${active ? "opacity-100" : "opacity-0"}`}
      >
        {label}
      </span>
      <div
        ref={feedRef}
        className="absolute right-0 bottom-16 left-0 font-mono text-[12.5px] leading-[21px] whitespace-pre"
        style={{ color: "var(--code)" }}
      />
    </div>
  );
}

export function CodeColumns({
  layers,
  motionOk,
  names,
}: {
  layers: Layer[];
  motionOk: boolean;
  names: Record<Layer, string>;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid gap-8 px-5 sm:px-8 md:grid-cols-3">
      {COLS.map((c) => (
        <Column key={c.layer} layer={c.layer} label={`${c.num} · ${names[c.layer].toLowerCase()}`} active={layers.includes(c.layer)} motionOk={motionOk} />
      ))}
    </div>
  );
}
