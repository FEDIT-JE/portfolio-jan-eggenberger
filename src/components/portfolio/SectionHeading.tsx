import { cn } from "@/lib/utils";

interface Props {
  index?: string;
  label: string;
  heading: string;
  accent?: string;
  intro?: string;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({ index, label, heading, accent, intro, className, as: Tag = "h2" }: Props) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="eyebrow flex items-center gap-3 text-cream/45">
        {index && <span className="text-accent">{index}</span>}
        {label}
      </p>
      <Tag
        className="mt-5 font-medium tracking-[-0.025em] text-cream"
        style={{ fontSize: "clamp(2.1rem, 5.4vw, 4rem)", lineHeight: 1.02 }}
      >
        {heading}{" "}
        {accent && <span className="serif-italic text-accent">{accent}</span>}
      </Tag>
      {intro && (
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/55 sm:text-lg">
          {intro}
        </p>
      )}
    </div>
  );
}
