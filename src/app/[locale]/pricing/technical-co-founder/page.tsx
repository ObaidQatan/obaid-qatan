import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import LanguageSelector from "@/components/common/language-selector";
import { PartnershipPage } from "@/components/services";
import { technicalCoFounderContent } from "@/lib/data/services/technicalCoFounder";

const descriptions: Record<string, string> = {
  en: "A paid technical partnership for founders who have a product vision and need an experienced technical partner to plan, architect, lead, and deliver it — paid engagements with no equity arrangement.",
  ar: "شراكة تقنية مدفوعة للمؤسسين أصحاب الرؤية الذين يحتاجون شريكًا تقنيًا خبيرًا للتخطيط والتصميم والقيادة والتسليم — التزامات مدفوعة دون أي ترتيب للأسهم أو الملكية.",
  id: "Kemitraan teknis berbayar untuk pendiri yang memiliki visi produk dan membutuhkan mitra teknis berpengalaman untuk merencanakan, merancang, memimpin, dan menyelesaikannya — keterlibatan berbayar tanpa pengaturan ekuitas.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("common");
  return {
    title: t("appName") + " | " + t("technicalCoFounder"),
    description: descriptions[locale] ?? descriptions.en,
  };
}

const TechnicalCoFounder = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;
  if (!(locale in technicalCoFounderContent)) notFound();

  return (
    <section className="bg-background p-4">
      <div className="flex items-center text-foreground gap-2 max-w-[900px] mx-auto px-[20px]">
        <LanguageSelector className="text-inherit" nativeCursor />
        <span>|</span>
        <span className="uppercase">{locale}</span>
      </div>
      <PartnershipPage
        content={
          technicalCoFounderContent[locale as keyof typeof technicalCoFounderContent]
        }
        locale={locale as "en" | "ar" | "id"}
      />
    </section>
  );
};

export default TechnicalCoFounder;
