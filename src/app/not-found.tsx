"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/LanguageContext";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6 text-cream">
      <span
        aria-hidden
        className="giant-word pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[60%] opacity-70"
        style={{ fontSize: "clamp(12rem, 46vw, 34rem)" }}
      >
        404
      </span>
      <div className="relative w-full max-w-md rounded-3xl border border-cream/10 bg-panel p-8">
        <h1 className="text-2xl font-medium tracking-tight">{t.notFound.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-cream/60">{t.notFound.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink transition-colors hover:bg-cream">
            {t.notFound.home}
          </Link>
          <Link href="/resume" className="inline-flex h-12 items-center justify-center rounded-full border border-cream/15 px-6 text-sm font-medium text-cream/85 transition-colors hover:border-cream/40">
            {t.nav.resume}
          </Link>
        </div>
      </div>
    </main>
  );
}
