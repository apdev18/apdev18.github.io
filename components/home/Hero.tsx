"use client";

import { useCallback, useRef, useState } from "react";
import { REDUCED_STATE, type Layer } from "@/lib/anim/roles";
import type { PointerState } from "@/lib/anim/loop";
import { useMotionOk } from "@/lib/anim/useMotionOk";
import { SITE } from "@/lib/site";
import { CodeColumns } from "./CodeColumns";
import { LayerStack } from "./LayerStack";
import { RoleTyper } from "./RoleTyper";
import { ScrambleName } from "./ScrambleName";
import { TiltPhoto } from "./TiltPhoto";

export type HeroText = {
  hello: string;
  roles: string[];
  lead: string;
  ctaProjects: string;
  ctaContact: string;
  projectsHref: string;
  contactHref: string;
  photoAlt: string;
  layerNames: Record<Layer, string>;
};

export function Hero({ text }: { text: HeroText }) {
  const motionOk = useMotionOk();
  const [layers, setLayers] = useState<Layer[]>(REDUCED_STATE.layers);
  const pointer = useRef<PointerState | null>(null);
  const onLayers = useCallback((l: Layer[]) => setLayers(l), []);

  return (
    <section
      className="relative overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          nx: (e.clientX - r.left) / r.width - 0.5,
          ny: (e.clientY - r.top) / r.height - 0.5,
          at: performance.now(),
        };
      }}
    >
      <CodeColumns layers={layers} motionOk={motionOk} names={text.layerNames} />
      {/* Pelindung: kode memudar di belakang tulisan supaya nama tetap terbaca. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, var(--bg) 0%, color-mix(in oklab, var(--bg) 90%, transparent) 36%, color-mix(in oklab, var(--bg) 30%, transparent) 58%, color-mix(in oklab, var(--bg) 10%, transparent) 100%), linear-gradient(0deg, var(--bg) 0%, transparent 14%, transparent 82%, var(--bg) 100%)",
        }}
      />

      <div className="relative mx-auto grid min-h-[600px] max-w-6xl items-center gap-12 px-5 pt-8 pb-20 sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:pt-14">
        <div className="max-w-[30rem]">
          <p className="text-base text-muted">{text.hello}</p>
          <div className="mt-3 mb-4">
            <ScrambleName name={SITE.name} />
          </div>
          <RoleTyper roles={text.roles} motionOk={motionOk} onLayers={onLayers} />
          <p className="mt-4 mb-7 max-w-[40ch] text-base leading-relaxed text-muted">{text.lead}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={text.projectsHref}
              className="rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink hover:brightness-110"
            >
              {text.ctaProjects}
            </a>
            <a
              href={text.contactHref}
              className="rounded-md border border-line-strong bg-bg px-4 py-2.5 text-sm text-heading hover:border-accent"
            >
              {text.ctaContact}
            </a>
          </div>
          <ul className="mt-7 flex gap-5 font-mono text-xs text-dim">
            <li>
              <a href={SITE.github} target="_blank" rel="noopener" className="border-b border-line-strong pb-0.5 hover:text-heading">
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener" className="border-b border-line-strong pb-0.5 hover:text-heading">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="border-b border-line-strong pb-0.5 hover:text-heading">
                Email
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center lg:gap-8">
          <div className="w-[220px] sm:w-[250px]">
            <TiltPhoto alt={text.photoAlt} motionOk={motionOk} pointer={pointer} />
          </div>
          <LayerStack layers={layers} motionOk={motionOk} pointer={pointer} names={text.layerNames} />
        </div>
      </div>
    </section>
  );
}
