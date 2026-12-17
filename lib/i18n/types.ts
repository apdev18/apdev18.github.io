export type Locale = "id" | "en";

export interface Dict {
  nav: {
    projects: string;
    about: string;
    skills: string;
    contact: string;
    theme: string;
    switchTo: string;
  };
  hero: {
    hello: string;
    roles: [string, string, string];
    lead: string;
    ctaProjects: string;
    ctaContact: string;
    photoAlt: string;
    layerNames: { ui: string; server: string; db: string };
  };
  about: { title: string; body: string };
  project: { title: string; summary: string; cta: string; langNote: string | null };
  skills: { title: string; groups: { label: string; items: string[] }[] };
  contact: { title: string; lead: string };
  footer: { disclaimer: string };
}
