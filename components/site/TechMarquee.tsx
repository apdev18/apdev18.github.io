export function TechMarquee({ items }: { items: string[] }) {
  const row = items.join("  ·  ");
  return (
    <div className="relative overflow-hidden border-y border-line py-2.5 font-mono text-xs text-dim" aria-hidden="true">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-12 whitespace-pre">
        <span>{row}</span>
        <span>{row}</span>
        <span>{row}</span>
        <span>{row}</span>
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}
