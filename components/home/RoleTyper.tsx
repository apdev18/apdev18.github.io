"use client";

import { useEffect, useState } from "react";
import { runUntilAbort, sleep } from "@/lib/anim/loop";
import { DELETE_MS, REDUCED_STATE, ROLE_LAYERS, roleTimeline, TYPE_MS, type Layer } from "@/lib/anim/roles";

export function RoleTyper({
  roles,
  motionOk,
  onLayers,
}: {
  roles: string[];
  motionOk: boolean;
  onLayers: (layers: Layer[]) => void;
}) {
  const [text, setText] = useState(REDUCED_STATE.role);

  useEffect(() => {
    if (!motionOk) {
      onLayers(REDUCED_STATE.layers);
      return;
    }
    return runUntilAbort(async (signal) => {
      const timeline = roleTimeline(roles);
      await sleep(900, signal);
      for (let k = 0; ; k++) {
        const { role, holdMs } = timeline[k % timeline.length];
        onLayers(ROLE_LAYERS[role] ?? REDUCED_STATE.layers);
        for (let i = 1; i <= role.length; i++) {
          setText(role.slice(0, i));
          await sleep(TYPE_MS, signal);
        }
        await sleep(holdMs, signal);
        for (let i = role.length; i >= 0; i--) {
          setText(role.slice(0, i));
          await sleep(DELETE_MS, signal);
        }
        await sleep(250, signal);
      }
    });
  }, [motionOk, roles, onLayers]);

  return (
    <p className="h-9 text-2xl whitespace-nowrap text-heading">
      <span className="sr-only">{REDUCED_STATE.role}</span>
      <span aria-hidden="true">{motionOk ? text : REDUCED_STATE.role}</span>
      <span aria-hidden="true" className="caret ml-1 inline-block h-6 w-[3px] translate-y-1 bg-accent" />
    </p>
  );
}
