"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/LanguageContext";
import { social } from "@/lib/data";

/** Typographic wordmark, set in the same condensed cut as the headlines. */
export function Wordmark({ className = "text-[1.5rem] md:text-[1.65rem]" }: { className?: string }) {
  return (
    <span className={`display whitespace-nowrap uppercase leading-none ${className}`}>
      <span className="text-cream">Jan</span> <span className="text-cream/45">Eggenberger</span>
    </span>
  );
}

const sections = ["work", "expertise", "journey", "contact"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, setLocale, t } = useTranslation();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Step aside while reading down, come back on the way up
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 480);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = sections.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((cur) => (cur === e.target.id ? "" : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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
    { id: "work", label: t.nav.work, href: "/#work" },
    { id: "expertise", label: t.nav.expertise, href: "/#expertise" },
    { id: "journey", label: t.nav.journey, href: "/#journey" },
    { id: "contact", label: t.nav.contact, href: "/#contact" },
  ];

  const toggleLocale = () => setLocale(locale === "de" ? "en" : "de");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 transition-transform duration-500 ease-out sm:pt-4 ${
          hidden && !menuOpen ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="Main"
          className={`flex h-14 w-full items-center justify-between gap-1 rounded-full border border-cream/10 pl-6 pr-2 backdrop-blur-xl transition-colors duration-500 md:h-16 md:w-auto md:justify-start md:gap-3 md:pl-8 md:pr-2.5 ${
            scrolled || menuOpen ? "bg-ink/80 shadow-[0_10px_40px_rgba(0,0,0,0.5)]" : "bg-ink/45"
          }`}
        >
          <Link href="/" aria-label="Jan Eggenberger" className="flex h-full items-center md:pr-5" onClick={() => setMenuOpen(false)}>
            <Wordmark />
          </Link>

          <ul className="hidden items-center md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`block rounded-full px-4 py-2.5 text-sm transition-colors duration-200 hover:text-cream ${
                    active === link.id ? "bg-cream/10 text-cream" : "text-cream/60"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 md:ml-2 md:gap-2 md:border-l md:border-cream/10 md:pl-4">
            <button
              onClick={toggleLocale}
              aria-label={t.nav.switchTo}
              className="hidden h-11 rounded-full px-3.5 text-[13px] font-medium text-cream/60 transition-colors hover:text-cream md:block"
            >
              {locale === "de" ? "EN" : "DE"}
            </button>
            <Link
              href="/resume"
              className="hidden h-11 items-center rounded-full bg-cream px-6 text-sm font-medium text-ink transition-colors hover:bg-accent md:inline-flex"
            >
              {t.nav.resume}
            </Link>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full bg-cream/10 md:hidden"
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
