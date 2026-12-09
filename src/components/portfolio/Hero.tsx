"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslation } from "@/lib/LanguageContext";
import { person, projects } from "@/lib/data";

// Width of "PORTFOLIO" at font-size 290 in the condensed cut; refined on the client
const WORD_WIDTH = 1188;

export function Hero() {
  const { t } = useTranslation();
  const h = t.hero;
  const now = new Date();
  const years = now.getFullYear() - person.careerStart;
  // Vocational trainer since August 2022
  const trainerYears = now.getFullYear() - 2022 - (now.getMonth() < 7 ? 1 : 0);
  const stats = [`${years}`, `${projects.length}`, `${trainerYears}`];

  // The word fills its box exactly: the viewBox takes the measured text width,
  // so no browser has to squeeze the glyphs itself.
  const wordRef = useRef<SVGTextElement>(null);
  const [wordWidth, setWordWidth] = useState(WORD_WIDTH);
  useEffect(() => {
    const measure = () => {
      const w = wordRef.current?.getComputedTextLength();
      if (w && Number.isFinite(w) && w > 0) setWordWidth(Math.round(w));
    };
    measure();
    document.fonts?.ready.then(measure);
  }, []);

  const intro = (
    <>
      <p className="max-w-lg text-base leading-relaxed text-cream/80 sm:text-lg">{h.subtext}</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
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
    </>
  );

  return (
    <section data-hero className="relative isolate overflow-hidden">
      {/* Poster: word, cut-out portrait in front of it, name on top */}
      <div className="relative mx-auto overflow-hidden h-[100svh] max-h-[58rem] min-h-[36rem] max-w-[110rem] lg:max-h-[64rem] lg:min-h-[44rem]">
        {/* The word is an SVG so it stretches to the full height of the poster */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-3 top-[5.25rem] h-[42%] sm:inset-x-6 lg:top-24 lg:h-[76%]"
        >
          <div data-hero-word className="h-full w-full">
            <svg
              viewBox={`0 0 ${wordWidth} 200`}
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible opacity-0 animate-[wordUp_1.4s_cubic-bezier(0.16,1,0.3,1)_0.05s_forwards]"
            >
              <defs>
                <linearGradient id="hero-word" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ff7a30" />
                  <stop offset="0.2" stopColor="#e4571a" />
                  <stop offset="0.44" stopColor="#7c2f11" />
                  <stop offset="0.84" stopColor="#252525" />
                </linearGradient>
                <linearGradient id="hero-edge" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffc59e" stopOpacity="0.9" />
                  <stop offset="0.3" stopColor="#ff7a30" stopOpacity="0.55" />
                  <stop offset="0.62" stopColor="#ff7a30" stopOpacity="0" />
                </linearGradient>
              </defs>
              <text
                x="0"
                y="200"
                fontSize="290"
                ref={wordRef}
                fill="url(#hero-word)"
                stroke="url(#hero-edge)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                paintOrder="stroke"
                className="giant-word"
                style={{ fontStretch: "62%", fontWeight: 800 }}
              >
                PORTFOLIO
              </text>
            </svg>
          </div>
        </div>

        {/* Portrait */}
        <div className="pointer-events-none absolute bottom-[13%] left-1/2 aspect-square w-[min(100vw,30rem)] -translate-x-1/2 lg:bottom-0 lg:left-auto lg:right-[3%] lg:h-[84%] lg:w-auto lg:translate-x-0">
          <div data-hero-cut className="h-full w-full">
            <div className="relative h-full w-full opacity-0 animate-[fadeUp_1.2s_cubic-bezier(0.16,1,0.3,1)_0.25s_forwards]">
              <Image
                src="/images/avatar-cutout.webp"
                alt="Jan Eggenberger, Software Engineer"
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        {/* Ground the portrait in the page colour */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-ink from-40% to-transparent lg:h-44 lg:from-0%"
        />

        {/* Name */}
        <div className="absolute inset-x-5 bottom-7 sm:inset-x-8 lg:inset-x-auto lg:bottom-20 lg:left-[max(2.5rem,calc((100%-80rem)/2+2.5rem))] lg:max-w-[38rem]">
          <div data-hero-copy>
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-cream/70 sm:text-base">{h.hello}</p>
            <h1 className="display mt-2 uppercase text-cream" style={{ fontSize: "clamp(3.6rem, 16.5vw, 8rem)" }}>
              Jan
              <br />
              Eggenberger
            </h1>
            <p className="mt-4 text-sm font-medium uppercase tracking-[0.08em] text-accent sm:text-base">{h.role}</p>
            <div className="mt-5 hidden lg:block">{intro}</div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-14 pt-2 sm:px-8 lg:hidden">{intro}</div>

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
