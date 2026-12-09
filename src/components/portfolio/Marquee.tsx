import { coreSkills } from "@/lib/data";

export function Marquee() {
  const items = [...coreSkills, ...coreSkills];
  return (
    <div aria-hidden className="overflow-hidden border-y border-cream/10 py-4">
      <div className="marquee-track flex w-max items-center">
        {items.map((s, i) => (
          <span key={i} className="display whitespace-nowrap px-5 text-2xl uppercase text-cream/60 sm:text-3xl">
            {s} <span className="pl-8 text-cream/20">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
