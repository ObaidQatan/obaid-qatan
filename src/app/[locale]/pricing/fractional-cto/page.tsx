import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import LanguageSelector from "@/components/common/language-selector";
import { RetainerPage } from "@/components/services";
import { fractionalCtoContent } from "@/lib/data/services/fractionalCto";

const descriptions: Record<string, string> = {
  en: "Senior technical leadership on a monthly retainer: architecture decisions, developer guidance, risk prioritization, and delivery oversight — without hiring a full-time CTO.",
  ar: "قيادة تقنية خبيرة باستحقاق شهري: قرارات معمارية، توجيه المطورين، ترتيب المخاطر، وإشراف على التسليم — دون توظيف مدير تقني بدوام كامل.",
  id: "Kepemimpinan teknis senior dengan retainer bulanan: keputusan arsitektur, pembinaan developer, prioritas risiko, dan pengawasan pengiriman — tanpa merekrut CTO penuh waktu.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("common");
  return {
    title: t("appName") + " | " + t("fractionalCto"),
    description: descriptions[locale] ?? descriptions.en,
  };
}

const FractionalCto = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  if (!(locale in fractionalCtoContent)) notFound();

  return (
    <section className="bg-background p-4">
      <div className="flex items-center text-foreground gap-2 max-w-[900px] mx-auto px-[20px]">
        <LanguageSelector className="text-inherit" nativeCursor />
        <span>|</span>
        <span className="uppercase">{locale}</span>
      </div>
      <RetainerPage
        content={fractionalCtoContent[locale as keyof typeof fractionalCtoContent]}
        locale={locale as "en" | "ar" | "id"}
      />
    </section>
  );
};

export default FractionalCto;
