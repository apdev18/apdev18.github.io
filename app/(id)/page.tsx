import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";

export default function HomePage() {
  return (
    <>
      <SiteNav locale="id" showLangSwitch />
      <main className="mx-auto max-w-6xl px-5 py-24 sm:px-10">
        <h1 className="text-5xl font-semibold text-heading">Alga Prananda</h1>
        <p className="mt-3 text-xl">FullStack Developer</p>
      </main>
      <SiteFooter locale="id" />
    </>
  );
}
