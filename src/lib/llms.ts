import { coreSkills, person, projects, siteUrl, social } from "./data";
import { translations } from "./translations";

// Plain-text summaries for language models, following the llms.txt convention
// (https://llmstxt.org). Built from the same data as the pages, in English.
const t = translations.en;

const header = [
  `# ${person.name}`,
  "",
  `> ${t.resumePage.summary}`,
  "",
  `Role: ${t.hero.role}. Based in ${t.resumePage.location}. In his own words: "${t.hero.subtext}"`,
  "",
  "The site is available in German (default) and English. Contact: " + person.email,
].join("\n");

export function llmsTxt() {
  return [
    header,
    "",
    "## Pages",
    "",
    `- [Home](${siteUrl}/): Overview, selected projects, skills, career and contact`,
    `- [Resume](${siteUrl}/resume): Work experience, own ventures, education, skills and languages`,
    "",
    "## Projects",
    "",
    ...projects.map((p) => `- [${p.title}](${siteUrl}/work/${p.slug}): ${t.workPages[p.slug].label}. ${t.workPages[p.slug].short}`),
    "",
    "## Profiles",
    "",
    ...social.filter((s) => s.href.startsWith("http")).map((s) => `- [${s.name}](${s.href})`),
    "",
    "## Optional",
    "",
    `- [Full text](${siteUrl}/llms-full.txt): Complete content of the site in one plain-text file`,
    "",
  ].join("\n");
}

export function llmsFullTxt() {
  const r = t.resume;
  const job = (e: { company: string; place: string; role: string; period: string; points: string[] }) =>
    [`### ${e.role}, ${e.company} (${e.place})`, e.period, "", ...e.points.map((x) => `- ${x}`), ""].join("\n");

  return [
    header,
    "",
    "## Skills",
    "",
    coreSkills.join(", "),
    "",
    ...t.expertise.items.map((i) => `- ${i.title}: ${i.description}`),
    "",
    "## Work experience",
    "",
    ...r.experience.map(job),
    "## Own ventures",
    "",
    ...r.ventures.map(job),
    "## Education",
    "",
    ...r.education.map((e) => `- ${e.title}, ${e.place} (${e.period})`),
    "",
    "## Languages",
    "",
    ...r.languages.map((l) => `- ${l.name}: ${l.level}`),
    "",
    "## Projects",
    "",
    ...projects.flatMap((p) => {
      const c = t.workPages[p.slug];
      return [
        `### ${p.title}`,
        "",
        `- Type: ${c.label}`,
        `- Role: ${c.role}`,
        `- Status: ${c.status}`,
        `- Website: ${p.href}`,
        `- Page: ${siteUrl}/work/${p.slug}`,
        `- Tech: ${p.tags.join(", ")}`,
        "",
        c.tagline,
        "",
        c.overview,
        "",
        ...c.sections.flatMap((s) => [`#### ${s.title}`, "", s.body, ""]),
      ];
    }),
    "## Contact",
    "",
    `- Email: ${person.email}`,
    ...social.filter((s) => s.href.startsWith("http")).map((s) => `- ${s.name}: ${s.href}`),
    "",
  ].join("\n");
}
