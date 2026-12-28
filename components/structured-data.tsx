import { siteConfig } from "@/src/data/site";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Applied AI Engineer",
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressCountry: "IN",
    },
    sameAs: [siteConfig.linkedin, siteConfig.github],
    knowsAbout: ["Applied AI", "AI agents", "RAG", "Machine learning", "AI product engineering"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: `${siteConfig.name} — Applied AI Engineer`,
    url: siteConfig.url,
    description: "Portfolio of AI engineering, agent systems, RAG applications and decision-support products.",
    author: { "@id": `${siteConfig.url}/#person` },
  },
];

export function StructuredData() {
  const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
