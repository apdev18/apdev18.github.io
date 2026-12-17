import { getDict, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <footer className="mx-auto w-full max-w-6xl border-t border-line px-5 py-8 text-sm text-dim sm:px-10">
      <p>{t.footer.disclaimer}</p>
      <p className="mt-2 font-mono text-xs">
        © 2026 {SITE.name}
      </p>
    </footer>
  );
}
