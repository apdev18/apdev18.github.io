import { DEMO_URL, SITE } from "@/lib/site";

const subject = encodeURIComponent("Permintaan Akses Demo e-Office");

export function DemoActions() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {DEMO_URL ? (
        <a
          href={DEMO_URL}
          target="_blank"
          rel="noopener"
          className="rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink hover:brightness-110"
        >
          Buka Demo
        </a>
      ) : (
        <span
          aria-disabled="true"
          className="cursor-not-allowed rounded-md border border-line px-4 py-2.5 text-sm text-dim"
        >
          Buka Demo <span className="ml-1 font-mono text-xs">· Segera</span>
        </span>
      )}
      <a
        href={`mailto:${SITE.email}?subject=${subject}`}
        className="rounded-md border border-line-strong px-4 py-2.5 text-sm text-heading hover:border-accent"
      >
        Minta Akses Demo
      </a>
    </div>
  );
}
