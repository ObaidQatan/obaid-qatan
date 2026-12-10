import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import LanguageSelector from "@/components/common/language-selector";
import { ProjectPage } from "@/components/services";
import { legacyModernizationContent } from "@/lib/data/services/legacyModernization";

const descriptions: Record<string, string> = {
  en: "Assessment and phased modernization of existing software: outdated code, difficult integrations, and careful data migration — scoped to your actual system and business needs.",
  ar: "تقييم وتحديث مرحلي للبرمجيات القديمة: شيفرة قديمة، تكاملات صعبة، وترحيل بيانات دقيق — بنطاق يناسب نظامك الفعلي واحتياجات عملك.",
  id: "Penilaian dan modernisasi bertahap perangkat lunak yang ada: kode usang, integrasi sulit, dan migrasi data yang hati-hati — sesuai dengan sistem Anda yang sebenarnya dan kebutuhan bisnis.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("common");
  return {
    title: t("appName") + " | " + t("legacySoftwareModernization"),
    description: descriptions[locale] ?? descriptions.en,
  };
}

const LegacySoftwareModernization = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  if (!(locale in legacyModernizationContent)) notFound();

  return (
    <section className="bg-background p-4">
      <div className="flex items-center text-foreground gap-2 max-w-[900px] mx-auto px-[20px]">
        <LanguageSelector className="text-inherit" nativeCursor />
        <span>|</span>
        <span className="uppercase">{locale}</span>
      </div>
      <ProjectPage
        content={legacyModernizationContent[locale as keyof typeof legacyModernizationContent]}
        locale={locale as "en" | "ar" | "id"}
      />
    </section>
  );
};

export default LegacySoftwareModernization;
