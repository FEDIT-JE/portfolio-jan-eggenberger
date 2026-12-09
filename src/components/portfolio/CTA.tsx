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

  const rows = [
    { label: t.cta.emailLabel, value: person.email, href: `mailto:${person.email}` },
    { label: t.cta.locationLabel, value: t.hero.location },
    ...social.slice(0, 3).map((s) => ({ label: s.name, value: s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: s.href })),
  ];

  return (
    <section id="contact" data-parallax-host className="relative overflow-hidden border-t border-cream/10 py-20 sm:py-28 lg:py-36">
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-cream/45">
              <span className="text-accent">05</span>
              {t.cta.label}
            </p>
            <h2
              className="display mt-6 uppercase text-cream"
              style={{ fontSize: "clamp(3.4rem, 13vw, 8rem)" }}
            >
              {t.cta.heading}{" "}
              <span className="serif-italic normal-case text-accent">{t.cta.headingAccent}</span>
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-cream/55">{t.cta.text}</p>

            <ul className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
              {rows.map((r, i) => {
                const inner = (
                  <>
                    <span className="text-sm text-cream/45">{r.label}</span>
                    <span className="truncate text-sm text-cream/85 transition-colors group-hover:text-accent sm:text-base">
                      {r.value}
                      {"href" in r && r.href?.startsWith("http") && <span aria-hidden className="ml-2 text-cream/30">↗</span>}
                    </span>
                  </>
                );
                return (
                  <li key={r.label} >
                    {"href" in r && r.href ? (
                      <a
                        href={r.href}
                        {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center justify-between gap-6 py-4"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center justify-between gap-6 py-4">{inner}</div>
                    )}
                  </li>
                );
              })}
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
