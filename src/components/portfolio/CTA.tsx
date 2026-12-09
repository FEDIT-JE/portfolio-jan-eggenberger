"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/LanguageContext";
import { person, social } from "@/lib/data";
import { Container } from "./Container";

export function CTA() {
  const { t } = useTranslation();
  const f = t.cta.form;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, _trap: trap }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-cream/10 bg-cream/[0.04] px-4 py-3.5 text-base text-cream placeholder-cream/25 transition-colors duration-200 focus:border-accent/70 focus:bg-cream/[0.06] focus:outline-none sm:text-sm";
  const labelClass = "mb-2 block text-sm text-cream/60";

  const handles: Record<string, string> = {
    GitHub: "FEDIT-JE",
    LinkedIn: "Jan Eggenberger",
    Instagram: "@jan.eggenberger",
  };
  const links = social.filter((s) => handles[s.name]);

  return (
    <section id="contact" data-parallax-host className="relative overflow-hidden border-t border-cream/10 py-20 sm:py-28 lg:py-36">
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-cream/45">
              <span className="text-accent">04</span>
              {t.cta.label}
            </p>
            <h2
              className="display mt-6 uppercase text-cream"
              style={{ fontSize: "clamp(3.4rem, 13vw, 8rem)" }}
            >
              {t.cta.heading}{" "}
              <span className="text-accent">{t.cta.headingAccent}</span>
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-cream/55">{t.cta.text}</p>

            <div className="mt-10">
              <p className="eyebrow text-cream/40">{t.cta.emailLabel}</p>
              <a
                href={`mailto:${person.email}`}
                className="group mt-3 inline-flex max-w-full items-baseline gap-3 text-cream transition-colors hover:text-accent"
              >
                <span className="truncate border-b border-cream/25 pb-1 text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:border-accent sm:text-[2rem]">
                  {person.email}
                </span>
                <span aria-hidden className="text-xl text-cream/35 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent">→</span>
              </a>
              <p className="mt-4 text-sm text-cream/45">{t.hero.location}</p>
            </div>

            <ul className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {links.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-cream/10 px-5 py-4 transition-colors duration-300 hover:border-accent/60 hover:bg-cream/[0.03] sm:flex-col sm:items-start sm:justify-start sm:gap-6"
                  >
                    <span className="flex w-full items-center justify-between text-sm font-medium text-cream">
                      {l.name}
                      <span aria-hidden className="hidden text-cream/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:inline">↗</span>
                    </span>
                    <span className="shrink-0 truncate text-sm text-cream/45 sm:max-w-full">{handles[l.name]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl border border-cream/10 bg-panel p-6 sm:p-9"
            >
              {/* Honeypot: hidden from humans, bots fill it */}
              <input
                type="text"
                name="website"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", opacity: 0, pointerEvents: "none", height: 0, width: 0 }}
              />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className={labelClass}>{f.name}</label>
                  <input id="c-name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Max Mustermann" />
                </div>
                <div>
                  <label htmlFor="c-email" className={labelClass}>{f.email}</label>
                  <input id="c-email" type="email" required autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="max@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="c-subject" className={labelClass}>{f.subject}</label>
                <input id="c-subject" type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass} placeholder={f.subjectPlaceholder} />
              </div>
              <div>
                <label htmlFor="c-message" className={labelClass}>{f.message}</label>
                <textarea id="c-message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass + " resize-none"} placeholder={f.messagePlaceholder} />
              </div>

              <div aria-live="polite">
                {status === "success" && <p className="text-sm text-emerald-400">{f.success}</p>}
                {status === "error" && <p className="text-sm text-red-400">{f.error}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="h-14 w-full rounded-full bg-accent text-sm font-medium text-ink transition-colors duration-300 hover:bg-cream disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "sending" ? f.sending : f.send}
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
