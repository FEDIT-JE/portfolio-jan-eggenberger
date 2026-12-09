"use client";

import Image from "next/image";
import { useTranslation } from "@/lib/LanguageContext";
import { Container } from "./Container";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

const shots = [
  { src: "/images/photos/street.jpg", speed: 0.05, cls: "aspect-[2/3]" },
  { src: "/images/photos/guitar.jpg", speed: -0.05, cls: "aspect-[3/2] sm:aspect-[2/3] sm:mt-16" },
  { src: "/images/photos/roses.jpg", speed: 0.08, cls: "aspect-[3/2] sm:aspect-[2/3]" },
  { src: "/images/photos/arcade.jpg", speed: -0.03, cls: "aspect-[2/3] -mt-[33%] sm:mt-16" },
];

export function PhotoSection() {
  const { t } = useTranslation();
  const p = t.photo;

  return (
    <Section id="photography" className="border-t border-cream/10">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading index="04" label={p.label} heading={p.heading} accent={p.headingAccent} intro={p.text} />
          <a
            href="https://www.instagram.com/jxn.visualzz"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit border-b border-cream/25 pb-1 text-sm text-cream/75 transition-colors hover:border-accent hover:text-accent"
          >
            {p.instagram} ↗
          </a>
        </div>

        <div data-parallax-host className="mt-14 grid grid-cols-2 items-start gap-3 sm:grid-cols-4 sm:gap-5">
          {shots.map((s, i) => (
            <div key={s.src} data-parallax={s.speed} className={s.cls}>
              <div className={`reveal-clip relative h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl`}>
                <Image
                  src={s.src}
                  alt={p.alts[i]}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.06]"
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
