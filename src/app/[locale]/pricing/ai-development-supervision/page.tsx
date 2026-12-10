import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import LanguageSelector from "@/components/common/language-selector";
import { RetainerPage } from "@/components/services";
import { aiDevelopmentSupervisionContent } from "@/lib/data/services/aiDevelopmentSupervision";

const descriptions: Record<string, string> = {
  en: "Experienced review of your AI-generated code and architecture at an agreed monthly capacity: bug and security checks, practical feedback, and developer guidance — without unlimited monitoring.",
  ar: "مراجعة خبيرة لشيفرتك ومعماريتك المولدة بالذكاء الاصطناعي بسعة شهرية متفق عليها: فحص الأخطاء والثغرات الأمنية، ملاحظات عملية، وتوجيه للمطورين — دون مراقبة غير محدودة.",
  id: "Ulasan berpengalaman atas kode dan arsitektur hasil AI Anda dengan kapasitas bulanan yang disepakati: pemeriksaan bug dan keamanan, masukan praktis, dan bimbingan developer — tanpa pemantauan tanpa batas.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("common");
  return {
    title: t("appName") + " | " + t("aiDevelopmentSupervision"),
    description: descriptions[locale] ?? descriptions.en,
  };
}

const AiDevelopmentSupervision = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  if (!(locale in aiDevelopmentSupervisionContent)) notFound();

  return (
    <section className="bg-background p-4">
      <div className="flex items-center text-foreground gap-2 max-w-[900px] mx-auto px-[20px]">
        <LanguageSelector className="text-inherit" nativeCursor />
        <span>|</span>
        <span className="uppercase">{locale}</span>
      </div>
      <RetainerPage
        content={aiDevelopmentSupervisionContent[locale as keyof typeof aiDevelopmentSupervisionContent]}
        locale={locale as "en" | "ar" | "id"}
      />
    </section>
  );
};

export default AiDevelopmentSupervision;
