import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootShell } from "@/components/site/RootShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Alga Prananda | FullStack Developer",
};

export default function EnLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
