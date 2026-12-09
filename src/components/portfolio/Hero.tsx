"use client";

import Image from "next/image";
import { useTranslation } from "@/lib/LanguageContext";
import { person, projects } from "@/lib/data";

export function Hero() {
  const { t } = useTranslation();
  const h = t.hero;
  const now = new Date();
  const years = now.getFullYear() - person.careerStart;
  // Vocational trainer since August 2022
  const trainerYears = now.getFullYear() - 2022 - (now.getMonth() < 7 ? 1 : 0);
  const stats = [`${years}`, `${projects.length}`, `${trainerYears}`];

  return (
    <section data-parallax-host className="relative isolate overflow-hidden">
      {/* Giant word, stretched tall so it fades out behind portrait and copy */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[4.5rem] -z-10 flex justify-center sm:top-20">
        <div data-parallax="-0.16">
          <span
            className="giant-word block origin-top whitespace-nowrap opacity-0 animate-[wordUp_1.4s_cubic-bezier(0.16,1,0.3,1)_0.05s_forwards]"
            style={{ fontSize: "clamp(6.5rem, 25.5vw, 31rem)", scale: "1 1.9" }}
          >
            PORTFOLIO
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-x-10 gap-y-12 px-5 pb-16 pt-[42vw] sm:px-8 sm:pt-[30vw] lg:grid-cols-12 lg:px-10 lg:pb-24 lg:pt-[19vw]">
        {/* Copy */}
        <div className="order-2 lg:order-1 lg:col-span-6 lg:pb-6">
          <p className="serif-italic text-3xl text-cream/90 sm:text-4xl lg:text-5xl">{h.hello}</p>
          <h1 className="display mt-2 uppercase text-cream" style={{ fontSize: "clamp(3.7rem, 16vw, 8rem)" }}>
            Jan
            <br />
            Eggenberger
          </h1>
          <p className="mt-6 text-sm font-medium uppercase tracking-[0.08em] text-accent sm:text-base">{h.role}</p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-cream/65 sm:text-lg">{h.subtext}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-12 items-center rounded-full bg-cream px-7 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
            >
              {h.cta1}
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-full border border-cream/20 px-7 text-sm font-medium text-cream/90 transition-colors duration-300 hover:border-cream/50"
            >
              {h.cta2}
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="order-1 mx-auto w-[min(72vw,21rem)] lg:order-2 lg:col-span-5 lg:col-start-8 lg:w-full">
          <div data-parallax="0.07">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] opacity-0 animate-[fadeUp_1.1s_cubic-bezier(0.16,1,0.3,1)_0.2s_forwards] sm:rounded-[2.25rem]">
              <Image
                src={person.avatar}
                alt="Jan Eggenberger, Software Engineer"
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 72vw, 480px"
                className="object-cover object-[50%_18%]"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-xs text-cream/75 sm:text-sm">
                <span>{h.location}</span>
                <span>{h.since}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Numbers */}
      <div className="border-t border-cream/10">
        <dl className="mx-auto grid max-w-7xl grid-cols-3 px-5 sm:px-8 lg:px-10">
          {h.stats.map((s, i) => (
            <div key={s.label} className={`py-7 sm:py-10 ${i > 0 ? "border-l border-cream/10 pl-4 sm:pl-10" : ""} ${i < 2 ? "pr-3 sm:pr-10" : ""}`}>
              <dd className="display text-accent" style={{ fontSize: "clamp(2.4rem, 9vw, 5.5rem)" }}>
                {stats[i]}
              </dd>
              <dt className="mt-2 max-w-[14rem] text-xs leading-snug text-cream/55 sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
