import { getTranslations } from "next-intl/server";

import { LinkedText } from "@/components/services";
import { aiCodeRescueContent } from "@/lib/data/services/aiCodeRescue";
import { aiDevelopmentSupervisionContent } from "@/lib/data/services/aiDevelopmentSupervision";
import { fractionalCtoContent } from "@/lib/data/services/fractionalCto";
import { legacyModernizationContent } from "@/lib/data/services/legacyModernization";
import { technicalCoFounderContent } from "@/lib/data/services/technicalCoFounder";
import type { ServiceTier } from "@/lib/data/services/types";

type Locale = "en" | "ar" | "id";

const slugs = [
  "ai-code-rescue",
  "ai-development-supervision",
  "fractional-cto",
  "technical-co-founder",
  "legacy-software-modernization",
  "mco",
  "sam",
] as const;

const intro: Record<Locale, string> = {
  en: "Services offered by Eng. Obaid Qatan: AI Code Rescue, AI Development Supervision, Fractional CTO, Technical Co-founder, Legacy Software Modernization, Managed Cloud Operations, and Support and Maintenance. Below is a condensed overview of each service, who it is for, pricing tiers, and frequently asked questions, with links to the full service pages.",
  ar: "الخدمات التي يقدمها المهندس عبيد قطن: إنقاذ الأكواد بالذكاء الاصطناعي، الإشراف على تطوير الذكاء الاصطناعي، المدير التقني الجزئي، الشريك التقني المؤسس، تحديث الأنظمة القديمة، العمليات السحابية المُدارة، والدعم والصيانة. فيما يلي ملخص سريع عن كل خدمة ولمن هي، وخطط الأسعار، والأسئلة الشائعة، مع روابط إلى الصفحات الكاملة.",
  id: "Layanan yang ditawarkan oleh Eng. Obaid Qatan: AI Code Rescue, AI Development Supervision, Fractional CTO, Technical Co-founder, Legacy Software Modernization, Managed Cloud Operations, dan Support and Maintenance. Berikut ringkasan setiap layanan, untuk siapa layanan ini, tingkat harga, dan pertanyaan yang sering diajukan, dengan tautan ke halaman layanan lengkap.",
};

interface HubService {
  slug: string;
  content: {
    hero: { title: string; subtitle: string };
    whoFor?: { items: string[] };
    pricing: { tiers: ServiceTier[] };
    faq: { items: { q: string; a: string }[] };
  };
}

function collectTiers(content: unknown): ServiceTier[] {
  const c = content as {
    plans?: { tiers: ServiceTier[] };
    pricing?: { tiers?: ServiceTier[]; groups?: { tiers: ServiceTier[] }[] };
  };
  if (c.plans?.tiers) return c.plans.tiers;
  if (c.pricing?.tiers) return c.pricing.tiers;
  return (c.pricing?.groups ?? []).flatMap((g) => g.tiers);
}

const hubServices: { slug: string; l10n: Record<Locale, unknown> }[] = [
  { slug: "ai-code-rescue", l10n: aiCodeRescueContent },
  { slug: "ai-development-supervision", l10n: aiDevelopmentSupervisionContent },
  { slug: "fractional-cto", l10n: fractionalCtoContent },
  { slug: "technical-co-founder", l10n: technicalCoFounderContent },
  {
    slug: "legacy-software-modernization",
    l10n: legacyModernizationContent,
  },
];

export async function ServicesHub({ locale }: { locale: Locale }) {
  const t = await getTranslations("common");
  const prefix = locale === "en" ? "" : `/${locale}`;

  const services: HubService[] = hubServices.map(({ slug, l10n }) => {
    const content = l10n[locale] as HubService["content"] & {
      whoFor?: { items: string[] };
    };
    return { slug, content: { ...content, pricing: { tiers: collectTiers(content) } } };
  });

  return (
    <main className="max-w-[900px] mx-auto px-[20px] py-10 text-foreground">
      <h1 className="text-3xl font-bold mb-4">
        {locale === "ar" ? "خدمات المهندس عبيد قطن" : locale === "id" ? "Layanan Eng. Obaid Qatan" : "Eng. Obaid Qatan - Services"}
      </h1>
      <p className="mb-8 leading-relaxed">{intro[locale]}</p>

      {services.map(({ slug, content }) => (
        <section key={slug} className="mb-12">
          <h2 className="text-2xl font-semibold mb-2">{content.hero.title}</h2>
          <p className="mb-4 leading-relaxed">{content.hero.subtitle}</p>

          {content.whoFor && content.whoFor.items.length > 0 && (
            <>
              <h3 className="text-xl font-semibold mb-2">
                {locale === "ar" ? "لمن هذه الخدمة" : locale === "id" ? "Untuk siapa layanan ini" : "Who this is for"}
              </h3>
              <ul className="list-disc ps-6 mb-4 space-y-1">
                {content.whoFor.items.map((item) => (
                  <li key={item}>
                    <LinkedText text={item} locale={locale} />
                  </li>
                ))}
              </ul>
            </>
          )}

          <h3 className="text-xl font-semibold mb-2">
            {locale === "ar" ? "خطط الأسعار" : locale === "id" ? "Rencana harga" : "Pricing"}
          </h3>
          <ul className="mb-4 space-y-2">
            {content.pricing.tiers.map((tier) => (
              <li key={tier.name}>
                <strong>{tier.name}</strong>: {tier.involvement}, {tier.price}: {tier.description}
              </li>
            ))}
          </ul>

          <h3 className="text-xl font-semibold mb-2">FAQ</h3>
          <dl className="mb-4 space-y-3">
            {content.faq.items.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold">{item.q}</dt>
                <dd className="leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>

          <a href={`${prefix}/pricing/${slug}`} className="underline">
            {t("servicesCard.learnMore")} →
          </a>
        </section>
      ))}

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">{t("managedCloudOperations")}</h2>
        <p className="mb-2 leading-relaxed">{t("servicesCard.mco")}</p>
        <a href={`${prefix}/pricing/mco`} className="underline">
          {t("servicesCard.learnMore")} →
        </a>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">{t("supportAndMaintenance")}</h2>
        <p className="mb-2 leading-relaxed">{t("servicesCard.sam")}</p>
        <a href={`${prefix}/pricing/sam`} className="underline">
          {t("servicesCard.learnMore")} →
        </a>
      </section>
    </main>
  );
}

export { slugs as serviceSlugs };
