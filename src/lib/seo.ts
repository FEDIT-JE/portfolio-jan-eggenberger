import { person, projects, siteUrl, social } from "./data";

export const seo = {
  title: "Jan Eggenberger | Software Engineer & Gründer aus der Schweiz",
  description:
    "Jan Eggenberger ist Software Engineer und Berufsbildner aus Reitnau (Aargau). Er entwickelt Unternehmenssoftware mit C# und .NET und baut eigene Produkte wie HA MEIRA, CVolution, HelvetiBill, Offload Studios, Morrow und Keeps.",
  keywords: [
    "Jan Eggenberger",
    "Software Engineer Schweiz",
    "Softwareentwickler Aargau",
    "C# .NET Entwickler",
    "Next.js Entwickler Schweiz",
    "Webentwicklung Schweiz",
    "KI-Beratung KMU",
    "HA MEIRA",
    "CVolution",
    "HelvetiBill",
    "Offload Studios",
    "Morrow",
    "Keeps",
    "Berufsbildner Informatik",
  ],
};

const sameAs = social.filter((s) => s.href.startsWith("http")).map((s) => s.href);

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: person.name,
        givenName: "Jan",
        familyName: "Eggenberger",
        url: siteUrl,
        image: `${siteUrl}${person.avatar}`,
        email: `mailto:${person.email}`,
        jobTitle: "Software Engineer",
        description: seo.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: person.locality,
          addressRegion: "AG",
          addressCountry: person.country,
        },
        worksFor: { "@type": "Organization", name: "Federer Informatik AG" },
        alumniOf: { "@type": "Organization", name: "Raiffeisen Schweiz" },
        knowsLanguage: ["de", "en"],
        knowsAbout: [
          "C#",
          ".NET",
          "SQL",
          "Next.js",
          "React",
          "Angular",
          "TypeScript",
          "Supabase",
          "Stripe",
          "iOS",
          "Scrum",
          "Artificial intelligence for SMEs",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: person.name,
        description: seo.description,
        inLanguage: ["de-CH", "en"],
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Projekte von Jan Eggenberger",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: `${siteUrl}/work/${p.slug}`,
        })),
      },
    ],
  };
}

export function JsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
