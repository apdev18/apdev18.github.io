import { en } from "./en";
import { id } from "./id";
import type { Dict, Locale } from "./types";

export type { Dict, Locale };

export function getDict(locale: Locale): Dict {
  return locale === "en" ? en : id;
}

export const HOME_PATH: Record<Locale, string> = { id: "/", en: "/en/" };

export const SECTION_IDS: Record<Locale, { about: string; projects: string; skills: string; contact: string }> = {
  id: { about: "tentang", projects: "proyek", skills: "keahlian", contact: "kontak" },
  en: { about: "about", projects: "projects", skills: "skills", contact: "contact" },
};

export function alternates(locale: Locale) {
  return { canonical: HOME_PATH[locale], languages: { id: HOME_PATH.id, en: HOME_PATH.en } };
}
