export function ScreenshotSlot({ label }: { label: string }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex aspect-[16/10] items-center justify-center border-b border-dashed border-line font-mono text-xs text-dim">
        Tangkapan layar menyusul
      </div>
      <figcaption className="px-4 py-3 text-sm text-muted">{label}</figcaption>
    </figure>
  );
}
