import type { Metadata } from "next";
import { ResumeContent } from "@/components/portfolio/ResumeContent";
import { siteUrl } from "@/lib/data";
import { JsonLdString } from "@/lib/seo";

const title = "Lebenslauf";
const description =
  "Lebenslauf von Jan Eggenberger: Software Engineer und Berufsbildner bei der Federer Informatik AG, Ausbildung bei Raiffeisen Schweiz, Mitgründer von HA MEIRA, CTO von CVolution und Gründer von Offload Studios.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title: `${title} | Jan Eggenberger`, description, url: "/resume", type: "profile" },
  twitter: { title: `${title} | Jan Eggenberger`, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteUrl}/resume`,
  name: "Lebenslauf von Jan Eggenberger",
  mainEntity: { "@id": `${siteUrl}/#person` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Lebenslauf", item: `${siteUrl}/resume` },
    ],
  },
};

export default function ResumePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JsonLdString(jsonLd) }} />
      <ResumeContent />
    </>
  );
}
