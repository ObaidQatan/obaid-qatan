import type { MetadataRoute } from "next";

const base = "https://obaid.saas-tech.net";

const serviceSlugs = [
  "mco",
  "sam",
  "fractional-cto",
  "ai-development-supervision",
  "ai-code-rescue",
  "technical-co-founder",
  "legacy-software-modernization",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}/en`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...(["ar", "id"] as const).map((locale) => ({
      url: `${base}/${locale}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${base}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...(["en", "ar", "id"] as const)
      .filter((locale) => locale !== "en")
      .map((locale) => ({
        url: `${base}/${locale}/services`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.9,
      })),
    ...serviceSlugs.map((slug) => ({
      url: `${base}/pricing/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...(["en", "ar", "id"] as const)
      .filter((locale) => locale !== "en")
      .flatMap((locale) =>
        serviceSlugs.map((slug) => ({
          url: `${base}/${locale}/pricing/${slug}`,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.8,
        })),
      ),
    ...(["privacy-policy", "terms-and-conditions"] as const).flatMap(
      (slug) => [
        {
          url: `${base}/${slug}`,
          lastModified: now,
          changeFrequency: "yearly" as const,
          priority: 0.3,
        },
        ...(["ar", "id"] as const).map((locale) => ({
          url: `${base}/${locale}/${slug}`,
          lastModified: now,
          changeFrequency: "yearly" as const,
          priority: 0.3,
        })),
      ],
    ),
  ];

  return entries;
}
