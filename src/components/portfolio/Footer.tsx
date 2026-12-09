"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/LanguageContext";
import { projects, social } from "@/lib/data";
import { Container } from "./Container";
import { Monogram } from "./Navbar";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-cream/10 pt-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-3">
              <Monogram className="h-10 w-10" />
              <span className="text-base font-medium text-cream">Jan Eggenberger</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/45">{t.footer.tagline}</p>
          </div>
          <nav aria-label={t.nav.work} className="lg:col-span-4">
            <p className="eyebrow mb-4 text-cream/35">{t.nav.work}</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="text-sm text-cream/65 transition-colors hover:text-accent">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Social" className="lg:col-span-3">
            <p className="eyebrow mb-4 text-cream/35">Social</p>
            <ul className="space-y-2.5">
              {social.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer me" } : {})}
                    className="text-sm text-cream/65 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-cream/10 py-6">
          <p className="text-sm text-cream/40">© {year} Jan Eggenberger</p>
          <a href="#" className="text-sm text-cream/55 transition-colors hover:text-accent">
            {t.footer.top} ↑
          </a>
        </div>
      </Container>

      <div aria-hidden className="pointer-events-none -mb-[4.5vw] select-none overflow-hidden text-center">
        <span
          className="display block whitespace-nowrap uppercase text-transparent"
          style={{ fontSize: "23vw", WebkitTextStroke: "1px rgba(242,238,230,0.16)" }}
        >
          Eggenberger
        </span>
      </div>
    </footer>
  );
}
