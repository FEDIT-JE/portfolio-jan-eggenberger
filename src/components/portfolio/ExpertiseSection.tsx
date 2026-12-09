"use client";

import { useTranslation } from "@/lib/LanguageContext";
import { expertiseTags } from "@/lib/data";
import { Container } from "./Container";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function ExpertiseSection() {
  const { t } = useTranslation();

  return (
    <Section id="expertise">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading index="02" label={t.expertise.label} heading={t.expertise.heading} accent={t.expertise.headingAccent} intro={t.expertise.intro} />
            </div>
          </div>

          <ul className="border-t border-cream/10 lg:col-span-8">
            {t.expertise.items.map((item, i) => (
              <li key={item.title} className="grid gap-x-8 gap-y-3 border-b border-cream/10 py-7 sm:grid-cols-[13rem_1fr] sm:py-9">
                <h3 className="display text-3xl uppercase text-cream sm:text-4xl">{item.title}</h3>
                <div>
                  <p className="text-base leading-relaxed text-cream/70">{item.description}</p>
                  <p className="mt-3 text-sm text-cream/40">{expertiseTags[i].join(" / ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
