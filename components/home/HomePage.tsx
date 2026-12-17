import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { getDict, HOME_PATH, SECTION_IDS, type Locale } from "@/lib/i18n";
import { Hero } from "./Hero";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const ids = SECTION_IDS[locale];
  const home = HOME_PATH[locale];
  return (
    <>
      <SiteNav locale={locale} showLangSwitch />
      <main>
        <Hero
          text={{
            ...t.hero,
            projectsHref: `${home}#${ids.projects}`,
            contactHref: `${home}#${ids.contact}`,
            layerNames: t.hero.layerNames,
          }}
        />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
