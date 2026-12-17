import type { Dict } from "./types";

export const id: Dict = {
  nav: {
    projects: "Proyek",
    about: "Tentang",
    skills: "Keahlian",
    contact: "Kontak",
    theme: "Ganti tema terang atau gelap",
    switchTo: "English",
  },
  hero: {
    hello: "Halo, saya",
    roles: ["Front End Developer", "Back End Developer", "FullStack Developer"],
    lead: "Lulusan Teknik Informatika yang membangun aplikasi web dari tampilan sampai database.",
    ctaProjects: "Lihat proyek",
    ctaContact: "Hubungi saya",
    photoAlt: "Foto Alga Prananda",
    layerNames: { ui: "Tampilan", server: "Server", db: "Database" },
  },
  about: {
    title: "Tentang saya",
    body: "Saya Pegawai Negeri Sipil di Direktorat Jenderal Pajak, Kementerian Keuangan Republik Indonesia, lulusan Teknik Informatika. Karya terbaru saya adalah e-Office untuk KPP Pratama Muara Bungo, yang diluncurkan Desember 2026. Sebelumnya, saat magang dua bulan di BPPMDDTT Pekanbaru, saya membangun sistem pengarsipan surat berbasis web dengan PHP dan MySQL, sekaligus merancang tampilannya agar mudah digunakan. Untuk tugas akhir, saya menganalisis Pemilihan Presiden 2024 menggunakan Python dan machine learning. Di luar pekerjaan, saya mengikuti perkembangan teknologi dan terus mengasah kemampuan pemrograman sebagai hobi.",
  },
  project: {
    title: "e-Office KPP Pratama Muara Bungo",
    summary: "Aplikasi administrasi kantor dengan 21 modul.",
    cta: "Lihat proyek",
    langNote: null,
  },
  skills: {
    title: "Keahlian",
    groups: [
      { label: "Tampilan", items: ["React", "Tailwind CSS"] },
      {
        label: "Server",
        items: ["Next.js", "TypeScript", "PHP", "zod", "Google Apps Script", "Pembuatan dokumen PDF & DOCX"],
      },
      { label: "Database", items: ["MySQL", "MariaDB", "Prisma"] },
      { label: "Data", items: ["Python", "Machine learning"] },
    ],
  },
  contact: {
    title: "Kontak",
    lead: "Kirim email atau sapa saya di LinkedIn.",
  },
  footer: {
    disclaimer: "Situs pribadi. Tidak mewakili Direktorat Jenderal Pajak maupun Kementerian Keuangan.",
  },
};
