import type { Dict } from "./types";

export const en: Dict = {
  nav: {
    projects: "Projects",
    about: "About",
    skills: "Skills",
    contact: "Contact",
    theme: "Switch light or dark theme",
    switchTo: "Bahasa Indonesia",
  },
  hero: {
    hello: "Hi, I'm",
    roles: ["Front End Developer", "Back End Developer", "FullStack Developer"],
    lead: "Informatics Engineering graduate who builds web apps from the interface to the database.",
    ctaProjects: "See projects",
    ctaContact: "Get in touch",
    photoAlt: "Photo of Alga Prananda",
    layerNames: { ui: "Interface", server: "Server", db: "Database" },
  },
  about: {
    title: "About me",
    body: "I am a civil servant at the Directorate General of Taxes, Ministry of Finance of the Republic of Indonesia, and I hold a degree in Informatics Engineering. Most recently, I built e-Office for KPP Pratama Muara Bungo, launching in December 2026. Before that, during a two-month internship at BPPMDDTT Pekanbaru, I built a web-based letter archiving system with PHP and MySQL and designed its interface to keep it easy to use. For my final project, I analyzed the 2024 presidential election using Python and machine learning. Outside of work, I keep up with new technology and keep sharpening my programming skills as a hobby.",
  },
  project: {
    title: "e-Office KPP Pratama Muara Bungo",
    summary: "An office administration app with 21 modules.",
    cta: "View project",
    langNote: "in Indonesian",
  },
  skills: {
    title: "Skills",
    groups: [
      { label: "Interface", items: ["React", "Tailwind CSS"] },
      {
        label: "Server",
        items: ["Next.js", "TypeScript", "PHP", "zod", "Google Apps Script", "PDF & DOCX generation"],
      },
      { label: "Database", items: ["MySQL", "MariaDB", "Prisma"] },
      { label: "Data", items: ["Python", "Machine learning"] },
    ],
  },
  contact: {
    title: "Contact",
    lead: "Send me an email or say hi on LinkedIn.",
  },
  footer: {
    disclaimer: "Personal site. It does not represent the Directorate General of Taxes or the Ministry of Finance.",
  },
};
