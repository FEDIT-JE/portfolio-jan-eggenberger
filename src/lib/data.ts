// Language-independent data. All copy lives in translations.ts.

export const siteUrl = "https://jan-eggenberger.com";

export const person = {
  name: "Jan Eggenberger",
  avatar: "/images/avatar.jpg",
  email: "jan@eggenberger.biz",
  locality: "Reitnau",
  region: "Aargau",
  country: "CH",
  birthdate: "2001-09-06",
  careerStart: 2017,
};

export const social = [
  { name: "GitHub", href: "https://github.com/FEDIT-JE" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/jan-eggenberger-903517179" },
  { name: "Instagram", href: "https://www.instagram.com/jan.eggenberger" },
  { name: "Email", href: "mailto:jan@eggenberger.biz" },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export const projectSlugs = [
  "ha-meira",
  "cvolution",
  "helvetibill",
  "offload-studios",
  "morrow",
  "keeps",
] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export type Project = {
  slug: ProjectSlug;
  title: string;
  image: string;
  tags: string[];
  href: string;
  domain: string;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "ha-meira",
    title: "HA MEIRA",
    image: "/images/hameira.png",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "TypeScript"],
    href: "https://ha-meira.ch",
    domain: "ha-meira.ch",
    year: "2025",
  },
  {
    slug: "cvolution",
    title: "CVolution",
    image: "/images/cvolution.png",
    tags: ["Next.js", "Supabase", "Tailwind CSS", "TypeScript"],
    href: "https://cvolution.ch",
    domain: "cvolution.ch",
    year: "2025",
  },
  {
    slug: "helvetibill",
    title: "HelvetiBill",
    image: "/images/helvetibill.png",
    tags: ["Next.js", "Supabase", "Stripe", "TypeScript", "Tailwind CSS"],
    href: "https://helvetibill.ch",
    domain: "helvetibill.ch",
    year: "2026",
  },
  {
    slug: "offload-studios",
    title: "Offload Studios",
    image: "/images/offload-studios.png",
    tags: ["AI workplaces", "Training", "Microsoft 365", "Google Workspace"],
    href: "https://offload-studios.ch",
    domain: "offload-studios.ch",
    year: "2026",
  },
  {
    slug: "morrow",
    title: "Morrow",
    image: "/images/morrow.png",
    tags: ["iOS", "Apple Intelligence", "Open Food Facts", "Apple Health", "Live Activities"],
    href: "https://morrowcalories.com",
    domain: "morrowcalories.com",
    year: "2026",
  },
  {
    slug: "keeps",
    title: "Keeps",
    image: "/images/keeps.png",
    tags: ["iOS", "Apple Intelligence", "Share Sheet"],
    href: "https://keeps-links.vercel.app",
    domain: "keeps-links.vercel.app",
    year: "2026",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

// ─── Skills ──────────────────────────────────────────────────────────────────

export const expertiseTags: string[][] = [
  ["C#", ".NET", "Blazor", "WPF", "xBase++"],
  ["SQL Server", "PostgreSQL"],
  ["Next.js", "React", "Supabase", "Stripe"],
  ["Apple Intelligence", "Live Activities", "Apple Health"],
  ["AI workplaces", "Microsoft 365", "Google Workspace"],
  ["Vocational trainer", "Scrum", "Team training"],
];

export const skillGroups = {
  daily: ["C# / .NET", "Blazor", "WPF", "xBase++", "SQL", "Scrum"],
  web: ["Next.js", "React", "Angular", "TypeScript", "Tailwind CSS", "Supabase", "Stripe"],
  more: ["Java", "iOS", "Apple Intelligence", "AI workflows"],
};

export const coreSkills = [
  "C# / .NET",
  "SQL",
  "Next.js",
  "React",
  "Angular",
  "TypeScript",
  "Java",
  "Blazor",
  "WPF",
  "xBase++",
  "Supabase",
  "Stripe",
  "Scrum",
];

export const photos = [
  { src: "/images/gallery/img01.jpg", w: 3264, h: 4928 },
  { src: "/images/gallery/img04.jpg", w: 4665, h: 3090 },
  { src: "/images/gallery/img03.jpg", w: 3264, h: 4928 },
  { src: "/images/gallery/img07.jpg", w: 1271, h: 2260 },
];
