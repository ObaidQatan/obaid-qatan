import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import LanguageSelector from "@/components/common/language-selector";
import { ProjectPage } from "@/components/services";
import { aiCodeRescueContent } from "@/lib/data/services/aiCodeRescue";
import { ServiceJsonLd, serviceAlternates, siteBaseUrl } from "@/lib/seo/service-json-ld";

const descriptions: Record<string, string> = {
  en: "Paid technical assessment of AI-built applications: findings, prioritized risks, and a practical repair plan, followed by separately scoped repair and productionization work.",
  ar: "تقييم تقني مدفوع للتطبيقات المبنية بالذكاء الاصطناعي، نتائج ومخاطر مرتبة حسب الأولوية وخطة إصلاح عملية، يليه عمل إصلاح وتجهيز للإنتاج بنطاق منفصل.",
  id: "Penilaian teknis berbayar untuk aplikasi hasil AI: temuan, risiko berprioritas, dan rencana perbaikan praktis, dilanjutkan pekerjaan perbaikan dan kesiapan produksi yang terpisah.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("common");
  const title = t("appName") + " | " + t("aiCodeRescue");
  const description = descriptions[locale] ?? descriptions.en;
  return {
    title,
    description,
    alternates: serviceAlternates("ai-code-rescue", locale),
    openGraph: {
      title,
      description,
      url: `${siteBaseUrl}/${locale}/pricing/ai-code-rescue`,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

const AiCodeRescue = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  if (!(locale in aiCodeRescueContent)) notFound();

  return (
    <section className="bg-background p-4">
      <div className="flex items-center text-foreground gap-2 max-w-[900px] mx-auto px-[20px]">
        <LanguageSelector className="text-inherit" nativeCursor />
        <span>|</span>
        <span className="uppercase">{locale}</span>
      </div>
      <ProjectPage
        content={aiCodeRescueContent[locale as keyof typeof aiCodeRescueContent]}
        locale={locale as "en" | "ar" | "id"}
      />
      <ServiceJsonLd
        content={aiCodeRescueContent[locale as keyof typeof aiCodeRescueContent]}
        path={`/${locale}/pricing/ai-code-rescue`}
      />
    </section>
  );
};

export default AiCodeRescue;
