import Link from "next/link";
import { getDict, HOME_PATH, SECTION_IDS, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function SiteNav({ locale, showLangSwitch }: { locale: Locale; showLangSwitch: boolean }) {
  const t = getDict(locale);
  const ids = SECTION_IDS[locale];
  const home = HOME_PATH[locale];
  const other: Locale = locale === "id" ? "en" : "id";
  const links = [
    { href: `${home}#${ids.projects}`, label: t.nav.projects },
    { href: `${home}#${ids.about}`, label: t.nav.about },
    { href: `${home}#${ids.skills}`, label: t.nav.skills },
    { href: `${home}#${ids.contact}`, label: t.nav.contact },
  ];

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-10">
      <Link href={home} className="font-mono text-sm text-dim hover:text-heading">
        {SITE.handle}
      </Link>
      <nav className="flex items-center gap-1 sm:gap-2">
        <ul className="hidden items-center gap-5 pr-3 text-sm text-dim md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-heading">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle label={t.nav.theme} />
        {showLangSwitch && (
          <Link
            href={HOME_PATH[other]}
            hrefLang={other}
            lang={other}
            className="grid h-9 place-items-center rounded-md border border-line px-3 font-mono text-xs text-dim hover:border-line-strong hover:text-heading"
          >
            <span aria-hidden="true">{other.toUpperCase()}</span>
            <span className="sr-only">{t.nav.switchTo}</span>
          </Link>
        )}
      </nav>
    </header>
  );
}
