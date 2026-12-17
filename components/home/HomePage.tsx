import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import type { Metadata } from "next";
import { alternates, getDict, HOME_PATH, SECTION_IDS, type Locale } from "@/lib/i18n";
import { Hero } from "./Hero";
import { About, Contact, ProjectCard, Skills } from "./Sections";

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
        <About id={ids.about} t={t.about} />
        <ProjectCard id={ids.projects} t={t.project} heading={t.nav.projects} />
        <Skills id={ids.skills} t={t.skills} />
        <Contact id={ids.contact} t={t.contact} />
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

export function homeMetadata(locale: Locale): Metadata {
  const t = getDict(locale);
  return {
    title: "Alga Prananda | FullStack Developer",
    description: t.hero.lead,
    alternates: alternates(locale),
    openGraph: {
      title: "Alga Prananda | FullStack Developer",
      description: t.hero.lead,
      url: HOME_PATH[locale],
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
      images: [{ url: "/img/alga.webp", width: 490, height: 640, alt: t.hero.photoAlt }],
    },
  };
}
