"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "@/lib/LanguageContext";
import { projects } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

/**
 * The section pins and vertical scroll drives the cards sideways, on every
 * screen size. With reduced motion it is a native swipeable snap carousel.
 */
export function ProjectsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const apply = () => setPinned(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (!pinned) {
      section.style.height = "";
      track.style.transform = "";
      return;
    }

    let distance = 0;
    let raf = 0;
    let current = -1;
    let width = 0;

    const target = () => {
      const top = section.getBoundingClientRect().top;
      return distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 0;
    };
    // Ease towards the scroll position instead of jumping to it
    const update = () => {
      raf = 0;
      const goal = target();
      current = current < 0 ? goal : current + (goal - current) * 0.14;
      if (Math.abs(goal - current) < 0.0005) current = goal;
      track.style.transform = `translate3d(${(-current * distance).toFixed(2)}px,0,0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${current.toFixed(4)})`;
      if (current !== goal) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      width = window.innerWidth;
      distance = Math.max(0, track.scrollWidth - width);
      // svh keeps the height stable while mobile browser bars slide in and out
      section.style.height = `calc(100svh + ${distance}px)`;
      current = -1;
      onScroll();
    };
    const onResize = () => {
      if (window.innerWidth !== width) measure();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned]);

  return (
    <section id="work" ref={sectionRef} className="relative">
      <div className={pinned ? "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16 lg:pt-0" : "py-20 sm:py-28"}>
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-8 px-5 sm:px-8 lg:px-10">
          <SectionHeading
            index="01"
            label={t.projects.label}
            heading={t.projects.heading}
            accent={t.projects.headingAccent}
            intro={pinned ? undefined : t.projects.intro}
          />
          {pinned ? (
            <div className="hidden w-56 shrink-0 pb-3 lg:block" data-bar>
              <div className="h-px w-full bg-cream/15">
                <div ref={barRef} className="h-px origin-left scale-x-0 bg-accent" />
              </div>
              <p className="eyebrow mt-3 text-right text-cream/40">
                {String(projects.length).padStart(2, "0")} / {t.projects.label}
              </p>
            </div>
          ) : (
            <p className="eyebrow hidden shrink-0 items-center gap-2 pb-3 text-cream/40 sm:flex">
              {t.projects.drag}
              <span aria-hidden>→</span>
            </p>
          )}
        </div>

        <div
          className={
            pinned
              ? "mt-7 sm:mt-10"
              : "no-scrollbar mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-5 sm:scroll-px-8"
          }
        >
          <div
            ref={trackRef}
            className={`flex w-max gap-5 px-5 sm:gap-7 sm:px-8 ${pinned ? "will-change-transform lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-[10vw] lg:pr-[12vw]" : "lg:px-10"}`}
          >
            {projects.map((p, i) => {
              const c = t.workPages[p.slug];
              return (
                <Link
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  aria-label={`${p.title}: ${t.projects.viewProject}`}
                  className={`group relative flex shrink-0 snap-start flex-col ${pinned ? "" : ""} w-[78vw] max-w-[26rem] sm:w-[26rem] sm:max-w-none lg:w-[clamp(24rem,56vh,34rem)]`}
                >
                  <div className="relative aspect-[13/9] overflow-hidden rounded-2xl bg-panel ring-1 ring-cream/10 transition-shadow duration-500 group-hover:ring-accent/50 sm:rounded-3xl">
                    <Image
                      src={p.image}
                      alt={`${p.title} – ${c.label}`}
                      fill
                      sizes="(max-width: 640px) 84vw, 544px"
                      className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <span className="display text-5xl text-accent sm:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="truncate text-xl font-medium tracking-tight text-cream sm:text-2xl">{p.title}</h3>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-300 group-hover:-rotate-45">
                            <path d="M2.5 7H11.5M7.5 3L11.5 7L7.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-cream/45">{c.label} · {c.status}</p>
                      <p className="mt-3 text-sm leading-relaxed text-cream/55">{c.short}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
