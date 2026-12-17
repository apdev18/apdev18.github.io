import type { Metadata } from "next";
import Link from "next/link";
import { RootShell } from "@/components/site/RootShell";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan | Alga Prananda",
};

export default function GlobalNotFound() {
  return (
    <RootShell lang="id">
      <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-5 sm:px-10">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-3 text-4xl font-semibold text-heading">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-muted" lang="en">
          Page not found.
        </p>
        <div className="mt-8 flex gap-3 text-sm">
          <Link href="/" className="rounded-md bg-accent px-4 py-2.5 font-semibold text-accent-ink">
            Ke beranda
          </Link>
          <Link href="/en/" className="rounded-md border border-line-strong px-4 py-2.5 text-heading" lang="en">
            English home
          </Link>
        </div>
      </main>
    </RootShell>
  );
}
