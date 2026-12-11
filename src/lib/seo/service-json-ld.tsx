import type { FaqItem } from "@/lib/data/services/types";

export const siteBaseUrl = "https://obaid.saas-tech.net";

export function serviceAlternates(slug: string, locale?: string) {
  const path = `/pricing/${slug}`;
  const languages: Record<string, string> = {
    en: `${siteBaseUrl}/en${path}`,
    ar: `${siteBaseUrl}/ar${path}`,
    id: `${siteBaseUrl}/id${path}`,
  };
  return {
    canonical: locale
      ? languages[locale] ?? `${siteBaseUrl}${path}`
      : `${siteBaseUrl}${path}`,
    languages,
  };
}

interface ServiceJsonLdContent {
  hero: { title: string; subtitle: string };
  faq: { items: FaqItem[] };
}

export function ServiceJsonLd({
  content,
  path,
}: {
  content: ServiceJsonLdContent;
  path: string;
}) {
  const url = `https://obaid.saas-tech.net${path}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: content.hero.title,
        description: content.hero.subtitle,
        provider: {
          "@type": "Person",
          name: "Eng. Obaid Qatan",
          url: "https://obaid.saas-tech.net",
        },
        url,
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
