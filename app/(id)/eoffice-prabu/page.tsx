import type { Metadata } from "next";
import { DemoActions } from "@/components/eoffice/DemoActions";
import { ModuleGrid3D } from "@/components/eoffice/ModuleGrid3D";
import { ScreenshotSlot } from "@/components/eoffice/ScreenshotSlot";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { TechMarquee } from "@/components/site/TechMarquee";
import { MODULES, TECH } from "@/lib/eoffice/modules";

export const metadata: Metadata = {
  title: "e-Office KPP Pratama Muara Bungo | Alga Prananda",
  description: "Aplikasi administrasi kantor dengan 21 modul untuk KPP Pratama Muara Bungo.",
  alternates: { canonical: "/eoffice-prabu/" },
};

export default function EofficePage() {
  return (
    <>
      <SiteNav locale="id" showLangSwitch={false} />
      <main>
        <section className="mx-auto grid max-w-6xl gap-12 overflow-x-clip px-5 pt-10 pb-16 sm:px-10 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:items-center xl:pt-16">
          <div>
            <p className="font-mono text-xs text-accent">Proyek · 2026</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-heading sm:text-5xl">
              e-Office KPP Pratama Muara Bungo
            </h1>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-muted">
              Aplikasi administrasi kantor dengan 21 modul dalam satu basis kode. Arahkan kursor atau ketuk modul untuk
              melihat fungsinya.
            </p>
            <div className="mt-7">
              <DemoActions />
            </div>
          </div>
          <ModuleGrid3D />
        </section>

        <TechMarquee items={TECH} />

        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
          <h2 className="text-2xl font-semibold text-heading">Teknologi</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {TECH.map((t) => (
              <li key={t} className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-text">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-prose text-muted">Demo memakai database terpisah dari produksi.</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-10">
          <h2 className="text-2xl font-semibold text-heading">Modul</h2>
          <ol className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m, i) => (
              <li key={m.name} className="flex gap-3 border-t border-line pt-4">
                <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-medium text-heading">{m.name}</p>
                  <p className="mt-1 text-sm text-muted">{m.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-10">
          <h2 className="text-2xl font-semibold text-heading">Tampilan aplikasi</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <ScreenshotSlot label="Beranda dan grafik realisasi" />
            <ScreenshotSlot label="Surat Tugas" />
            <ScreenshotSlot label="Buku Tamu dengan kode QR" />
          </div>
        </section>
      </main>
      <SiteFooter locale="id" />
    </>
  );
}
