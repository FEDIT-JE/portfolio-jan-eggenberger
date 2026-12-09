"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Container } from "./Container";
import { useTranslation } from "@/lib/LanguageContext";
import { projects, type ProjectSlug } from "@/lib/data";

export function ProjectDetail({ slug }: { slug: ProjectSlug }) {
  const { t } = useTranslation();
  const ui = t.projectDetail;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const c = t.workPages[slug];

  const meta = [
    { label: ui.role, value: c.role },
    { label: ui.year, value: project.year },
    { label: ui.status, value: c.status },
  ];

  return (
    <div className="min-h-screen bg-ink text-cream">
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative overflow-hidden pt-28 sm:pt-36">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
            style={{ background: "radial-gradient(55% 50% at 50% 0%, rgba(255,122,48,0.14) 0%, transparent 70%)" }}
          />
          <Container className="relative">
            <Link href="/#work" className="eyebrow inline-flex items-center gap-2 text-cream/45 transition-colors hover:text-accent">
              <span aria-hidden>←</span> {ui.allProjects}
            </Link>

            <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="eyebrow flex items-center gap-3 text-cream/45">
                  <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
                  {c.label}
                </p>
                <h1
                  className="display mt-5 uppercase text-cream"
                  style={{ fontSize: "clamp(3.6rem, 15vw, 10rem)" }}
                >
                  {project.title}
                </h1>
                <p className="mt-6 max-w-2xl text-xl font-medium leading-snug tracking-[-0.01em] text-cream/75 sm:text-2xl">
                  {c.tagline}
                </p>
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-fit shrink-0 items-center rounded-full bg-cream px-7 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent"
              >
                {project.domain} ↗
              </a>
            </div>
          </Container>

          {/* Cover */}
          <Container className="relative mt-12 sm:mt-16">
            <div data-parallax-host className="reveal-clip relative aspect-[13/8] overflow-hidden rounded-2xl ring-1 ring-cream/10 sm:rounded-[2rem]">
              <div data-parallax="0.05" className="absolute -inset-y-[6%] inset-x-0">
                <Image
                  src={project.image}
                  alt={`${project.title} – ${c.label}`}
                  fill
                  priority
                  quality={90}
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Container>
        </section>

        {/* Highlights */}
        <Container className="mt-14 sm:mt-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-cream/10 bg-cream/10 lg:grid-cols-4">
            {c.highlights.map((h, i) => (
              <div key={h.label} className={`bg-ink p-6 sm:p-8`}>
                <dd className="display text-accent" style={{ fontSize: "clamp(2.2rem, 7vw, 3.6rem)" }}>{h.value}</dd>
                <dt className="mt-2 text-sm leading-snug text-cream/55">{h.label}</dt>
              </div>
            ))}
          </dl>
        </Container>

        {/* Body */}
        <Container className="py-20 sm:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="space-y-6 rounded-3xl border border-cream/10 bg-panel p-7 lg:sticky lg:top-28">
                {meta.map((m) => (
                  <div key={m.label}>
                    <p className="eyebrow text-cream/35">{m.label}</p>
                    <p className="mt-1.5 text-[15px] text-cream/90">{m.value}</p>
                  </div>
                ))}
                <div>
                  <p className="eyebrow text-cream/35">{ui.stack}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-md border border-cream/15 px-2.5 py-1 text-[13px] text-cream/75">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-accent/50 pb-0.5 text-sm font-medium text-accent transition-colors hover:border-accent"
                >
                  {ui.visitSite} ↗
                </a>
              </div>
            </aside>

            <div className="space-y-14 lg:col-span-7 lg:col-start-6">
              <div >
                <h2 className="eyebrow text-accent">{ui.overview}</h2>
                <p className="mt-5 text-lg leading-relaxed text-cream/80 sm:text-xl">{c.overview}</p>
              </div>
              {c.sections.map((s, i) => (
                <div key={s.title} className="border-t border-cream/10 pt-10">
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm text-cream/35">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="text-2xl font-medium tracking-tight text-cream">{s.title}</h2>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-cream/60">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>

        {/* Next project */}
        <Link href={`/work/${next.slug}`} className="group block border-t border-cream/10">
          <Container className="flex items-center justify-between gap-6 py-14 sm:py-20">
            <div className="min-w-0">
              <p className="eyebrow text-cream/40">{ui.next}</p>
              <p
                className="display mt-3 truncate uppercase text-cream transition-colors duration-500 group-hover:text-accent"
                style={{ fontSize: "clamp(3rem, 11vw, 7.5rem)" }}
              >
                {next.title}
              </p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-cream/15 text-cream transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink sm:h-20 sm:w-20">
              <svg width="20" height="20" viewBox="0 0 14 14" fill="none" aria-hidden className="transition-transform duration-500 group-hover:-rotate-45"><path d="M2.5 7H11.5M7.5 3L11.5 7L7.5 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </Container>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
