import type { ReactNode } from "react";
import { instrument, jetbrains } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n";
import { ThemeScript } from "./ThemeScript";
import "../../app/globals.css";

export function RootShell({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html
      lang={lang}
      data-theme="dark"
      suppressHydrationWarning
      className={`${instrument.variable} ${jetbrains.variable}`}
    >
      {/* Root layout bersama untuk dua route group; <head> di App Router sah. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh bg-bg text-text">{children}</body>
    </html>
  );
}
