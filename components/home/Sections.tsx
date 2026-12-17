import Link from "next/link";
import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { MODULES } from "@/lib/eoffice/modules";
import { SITE } from "@/lib/site";

function Section({ id, num, title, children }: { id: string; num: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-6 border-t border-line px-5 py-20 sm:px-10">
      <div className="grid gap-8 md:grid-cols-[14rem_minmax(0,1fr)]">
        <h2 className="text-2xl font-semibold text-heading">
          <span className="mb-2 block font-mono text-xs font-normal text-accent">{num}</span>
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function About({ id, t }: { id: string; t: Dict["about"] }) {
  return (
    <Section id={id} num="01" title={t.title}>
      <p className="max-w-[62ch] text-lg leading-relaxed text-text">{t.body}</p>
    </Section>
  );
}

export function ProjectCard({ id, t, heading }: { id: string; t: Dict["project"]; heading: string }) {
  return (
    <Section id={id} num="02" title={heading}>
      <Link
        href="/eoffice-prabu/"
        className="group grid gap-8 rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:items-center"
      >
        <div>
          <p className="font-mono text-xs text-dim">2026</p>
          <h3 className="mt-2 text-2xl font-semibold text-heading">{t.title}</h3>
          <p className="mt-3 text-muted">{t.summary}</p>
          <p className="mt-6 text-sm font-semibold text-accent">
            {t.cta} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            {t.langNote && <span className="ml-2 font-mono text-xs font-normal text-dim">({t.langNote})</span>}
          </p>
        </div>
        <div aria-hidden="true" className="grid grid-cols-5 gap-1.5">
          {MODULES.map((m, i) => (
            <span
              key={m.name}
              className={`h-7 rounded-[3px] border transition-colors ${
                i % 4 === 1 ? "border-line-strong bg-surface-2 group-hover:border-accent" : "border-line"
              }`}
            />
          ))}
        </div>
      </Link>
    </Section>
  );
}

export function Skills({ id, t }: { id: string; t: Dict["skills"] }) {
  return (
    <Section id={id} num="03" title={t.title}>
      <dl className="divide-y divide-line border-y border-line">
        {t.groups.map((g) => (
          <div key={g.label} className="grid gap-2 py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
            <dt className="font-mono text-xs text-dim sm:pt-1">{g.label}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1 text-heading">
              {g.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Contact({ id, t }: { id: string; t: Dict["contact"] }) {
  return (
    <Section id={id} num="04" title={t.title}>
      <p className="text-muted">{t.lead}</p>
      <a
        href={`mailto:${SITE.email}`}
        className="mt-4 inline-block border-b-2 border-accent pb-1 text-2xl font-semibold break-all text-heading sm:text-3xl"
      >
        {SITE.email}
      </a>
      <ul className="mt-8 flex flex-wrap gap-6 font-mono text-sm">
        <li>
          <a href={SITE.linkedin} target="_blank" rel="noopener" className="text-dim hover:text-heading">
            LinkedIn ↗
          </a>
        </li>
        <li>
          <a href={SITE.github} target="_blank" rel="noopener" className="text-dim hover:text-heading">
            GitHub ↗
          </a>
        </li>
      </ul>
    </Section>
  );
}
