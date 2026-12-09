"use client";

import Link from "next/link";
import { useTranslation } from "@/lib/LanguageContext";
import { coreSkills } from "@/lib/data";
import { Container } from "./Container";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { Timeline } from "./Timeline";

export function JourneySection() {
  const { t } = useTranslation();
  const j = t.journey;
  const r = t.resume;

  return (
    <Section id="journey" className="border-t border-cream/10">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading index="03" label={j.label} heading={j.heading} accent={j.headingAccent} />
          <Link
            href="/resume"
            className="group inline-flex h-12 w-fit items-center rounded-full border border-cream/20 px-7 text-sm font-medium text-cream/85 transition-colors duration-300 hover:border-accent hover:text-cream"
          >
            {j.fullResume}
          </Link>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Experience */}
          <div className="lg:col-span-7">
            <h3 className="eyebrow mb-8 text-accent">{j.experienceTitle}</h3>
            <Timeline jobs={r.experience} />
            <h3 className="eyebrow mb-8 mt-14 text-accent">{j.venturesTitle}</h3>
            <Timeline jobs={r.ventures} />
          </div>

          {/* Education & skills */}
          <aside className="lg:col-span-5">
            <div className="space-y-10 rounded-3xl border border-cream/10 bg-panel p-7 sm:p-9 lg:sticky lg:top-28">
              <div>
                <h3 className="eyebrow mb-6 text-accent">{j.educationTitle}</h3>
                <ul className="divide-y divide-cream/10">
                  {r.education.map((e) => (
                    <li key={e.title} className="flex items-start justify-between gap-4 py-4 first:pt-0">
                      <div>
                        <p className="text-[15px] font-medium text-cream">{e.title}</p>
                        <p className="mt-0.5 text-sm text-cream/50">{e.place}</p>
                      </div>
                      <p className="shrink-0 pt-0.5 text-sm text-cream/50">{e.period}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow mb-5 text-accent">{j.skillsTitle}</h3>
                <ul className="flex flex-wrap gap-2">
                  {coreSkills.map((s) => (
                    <li key={s} className="rounded-md border border-cream/15 px-2.5 py-1 text-[13px] text-cream/75">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow mb-4 text-accent">{j.languagesTitle}</h3>
                <ul className="space-y-2">
                  {r.languages.map((l) => (
                    <li key={l.name} className="flex items-center justify-between text-sm">
                      <span className="text-cream/80">{l.name}</span>
                      <span className="text-sm text-cream/50">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        {/* Process + quote */}
        <div className="mt-20 grid overflow-hidden rounded-3xl border border-cream/10 lg:grid-cols-3">
          <div className="p-7 sm:p-10 lg:col-span-2">
            <h3 className="eyebrow mb-8 text-accent">{j.processTitle}</h3>
            <ol className="grid gap-8 sm:grid-cols-3">
              {r.steps.map((step, i) => (
                <li key={step.title} >
                  <span className="display text-5xl text-cream/25">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className="mt-4 text-lg font-medium text-cream">{step.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-cream/55">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="flex flex-col justify-between bg-accent p-7 text-ink sm:p-10">
            <blockquote className="text-xl font-medium leading-snug tracking-[-0.01em] sm:text-2xl">«{j.quote}»</blockquote>
            <figcaption className="mt-8 text-sm">
              <span className="font-medium">Armend Mustafa</span>
              <br />
              CEO, CVolution GmbH ·{" "}
              <a href="https://www.ha-meira.ch/#kunden" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {j.quoteSource}
              </a>
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
