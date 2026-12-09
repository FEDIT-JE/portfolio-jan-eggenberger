import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/portfolio/ProjectDetail";
import { getProject, projectSlugs, siteUrl } from "@/lib/data";
import { translations } from "@/lib/translations";
import { JsonLdString } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const c = translations.de.workPages[project.slug];
  const title = `${project.title}: ${c.label}`;
  return {
    title,
    description: c.short,
    keywords: [project.title, c.label, "Jan Eggenberger", ...project.tags],
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${title} | Jan Eggenberger`,
      description: c.short,
      url: `/work/${project.slug}`,
      type: "article",
      images: [{ url: project.image, width: 2005, height: 1236, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Jan Eggenberger`,
      description: c.short,
      images: [project.image],
    },
  };
}

export default async function WorkPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const c = translations.de.workPages[project.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${siteUrl}/work/${project.slug}#work`,
        name: project.title,
        headline: c.tagline,
        description: c.overview,
        url: `${siteUrl}/work/${project.slug}`,
        image: `${siteUrl}${project.image}`,
        sameAs: project.href,
        keywords: project.tags.join(", "),
        inLanguage: "de-CH",
        creator: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Projekte", item: `${siteUrl}/#work` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${siteUrl}/work/${project.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(jsonLd) }} />
      <ProjectDetail slug={project.slug} />
    </>
  );
}
