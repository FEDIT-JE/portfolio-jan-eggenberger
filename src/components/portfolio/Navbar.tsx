"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/LanguageContext";
import { social } from "@/lib/data";

export function Monogram({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`${className} shrink-0`} aria-hidden>
      <rect width="40" height="40" rx="11" fill="#ff7a30" />
      <g fill="none" stroke="#0b0b0c" strokeWidth="3.6" strokeLinecap="square">
        {/* J */}
        <path d="M17.5 11v12.5a4.75 4.75 0 0 1-9.5 0" strokeLinecap="butt" />
        {/* E */}
        <path d="M23.5 11v18M25 11h6.5M25 20h4.5M25 29h6.5" />
      </g>
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useTranslation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const navLinks = [
    { label: t.nav.work, href: "/#work" },
    { label: t.nav.expertise, href: "/#expertise" },
    { label: t.nav.journey, href: "/#journey" },
    { label: t.nav.contact, href: "/#contact" },
  ];

  const toggleLocale = () => setLocale(locale === "de" ? "en" : "de");

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Main"
          className={`mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border pl-2.5 pr-2.5 transition-all duration-500 ease-out ${
            scrolled || menuOpen
              ? "border-cream/10 bg-ink/70 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 pr-2" onClick={() => setMenuOpen(false)}>
            <Monogram />
            <span className="text-sm font-medium tracking-tight text-cream/90">Jan Eggenberger</span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-cream/10 bg-cream/[0.04] p-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-full px-4 py-1.5 text-[13px] text-cream/60 transition-colors duration-200 hover:bg-cream/10 hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLocale}
              aria-label={t.nav.switchTo}
              className="hidden h-9 rounded-full border border-cream/10 px-3.5 text-xs font-medium text-cream/60 transition-colors hover:border-cream/25 hover:text-cream md:block"
            >
              {locale === "de" ? "EN" : "DE"}
            </button>
            <Link
              href="/resume"
              className="hidden h-9 items-center rounded-full bg-cream px-4 text-[13px] font-medium text-ink transition-colors hover:bg-accent sm:inline-flex"
            >
              {t.nav.resume}
            </Link>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-full border border-cream/15 md:hidden"
            >
              <span className={`block h-px w-4 bg-cream transition-transform duration-300 ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`block h-px w-4 bg-cream transition-transform duration-300 ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ink/95 px-6 pb-10 pt-28 backdrop-blur-2xl transition-all duration-500 ease-out md:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-1 flex-col justify-center gap-1">
          {[...navLinks, { label: t.nav.resume, href: "/resume" }].map((link, i) => (
            <li
              key={link.href}
              className="overflow-hidden border-b border-cream/10"
            >
              <Link
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${80 + i * 55}ms` : "0ms" }}
                className={`flex items-baseline justify-between py-4 transition-all duration-500 ease-out ${
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <span className="display text-5xl uppercase text-cream">{link.label}</span>
                <span className="text-xs text-cream/40">0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between pt-8">
          <div className="flex gap-5">
            {social.slice(0, 3).map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1} className="eyebrow text-cream/50">
                {s.name}
              </a>
            ))}
          </div>
          <button
            onClick={toggleLocale}
            tabIndex={menuOpen ? 0 : -1}
            className="rounded-full border border-cream/15 px-4 py-2 text-xs font-medium text-cream/70"
          >
            {t.nav.switchTo}
          </button>
        </div>
      </div>
    </>
  );
}
