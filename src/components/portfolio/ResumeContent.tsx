"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Container } from "./Container";
import { Timeline } from "./Timeline";
import { useTranslation } from "@/lib/LanguageContext";
import { person, skillGroups, social } from "@/lib/data";

function getAge(birthdate: Date): number {
  const today = new Date();
  let age = today.getFullYear() - birthdate.getFullYear();
  const m = today.getMonth() - birthdate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthdate.getDate())) age--;
  return age;
}

export function ResumeContent() {
  const { t } = useTranslation();
  const p = t.resumePage;
  const r = t.resume;
  const j = t.journey;
  const age = getAge(new Date(person.birthdate));

  return (
    <div className="min-h-screen bg-ink text-cream">
      <Navbar />
      <main className="relative overflow-hidden pb-24 pt-28 sm:pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
          style={{ background: "radial-gradient(55% 50% at 50% 0%, rgba(255,122,48,0.14) 0%, transparent 70%)" }}
        />
        <Container size="lg" className="relative">
          {/* Header */}
          <header className="flex flex-col gap-8 border-b border-cream/10 pb-12 sm:flex-row sm:items-end sm:gap-10">
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-[2rem] ring-1 ring-cream/15 sm:h-44 sm:w-44">
              <Image src={person.avatar} alt="Jan Eggenberger" fill priority quality={95} sizes="176px" className="object-cover object-[50%_20%]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-accent">{p.label}</p>
              <h1
                className="display mt-3 uppercase text-cream"
                style={{ fontSize: "clamp(3.2rem, 13vw, 7rem)" }}
              >
                Jan Eggenberger
              </h1>
              <p className="mt-4 text-sm font-medium uppercase tracking-[0.08em] text-accent sm:text-base">{p.role}</p>
            </div>
          </header>

          <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-cream/75">{p.summary}</p>

              <h2 className="eyebrow mb-8 mt-14 text-accent">{j.experienceTitle}</h2>
              <Timeline jobs={r.experience} />

              <h2 className="eyebrow mb-8 mt-14 text-accent">{j.venturesTitle}</h2>
              <Timeline jobs={r.ventures} />

              <h2 className="eyebrow mb-6 mt-14 text-accent">{j.educationTitle}</h2>
              <ul className="divide-y divide-cream/10 border-y border-cream/10">
                {r.education.map((e) => (
                  <li key={e.title} className="flex items-start justify-between gap-4 py-5">
                    <div>
                      <p className="text-base font-medium text-cream">{e.title}</p>
                      <p className="mt-0.5 text-sm text-cream/50">{e.place}</p>
                    </div>
                    <p className="shrink-0 pt-1 text-sm text-cream/50">{e.period}</p>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <div className="space-y-10 rounded-3xl border border-cream/10 bg-panel p-7 sm:p-9 lg:sticky lg:top-28">
                <div>
                  <h2 className="eyebrow mb-5 text-accent">{j.skillsTitle}</h2>
                  <div className="space-y-5">
                    {(Object.keys(skillGroups) as (keyof typeof skillGroups)[]).map((g) => (
                      <div key={g}>
                        <p className="mb-2.5 text-xs text-cream/45">{p.skillGroups[g]}</p>
                        <ul className="flex flex-wrap gap-2">
                          {skillGroups[g].map((s) => (
                            <li key={s} className="rounded-md border border-cream/15 px-2.5 py-1 text-[13px] text-cream/75">
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="eyebrow mb-4 text-accent">{j.languagesTitle}</h2>
                  <ul className="space-y-2">
                    {r.languages.map((l) => (
                      <li key={l.name} className="flex items-center justify-between text-sm">
                        <span className="text-cream/80">{l.name}</span>
                        <span className="text-sm text-cream/50">{l.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="eyebrow mb-4 text-accent">{p.details}</h2>
                  <ul className="space-y-2 text-sm text-cream/70">
                    <li>{p.location}</li>
                    <li>{age} {p.age}</li>
                    <li>{p.license}</li>
                    <li>
                      <a href={`mailto:${person.email}`} className="transition-colors hover:text-accent">{person.email}</a>
                    </li>
                    {social.slice(0, 2).map((s) => (
                      <li key={s.name}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">{s.name} ↗</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/#contact"
                  className="flex h-12 items-center justify-center rounded-full bg-accent text-sm font-semibold text-ink transition-colors duration-300 hover:bg-cream"
                >
                  {p.contact}
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
