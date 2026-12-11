import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServicesHub } from "@/components/services-hub";

const metadata: Record<string, { title: string; description: string }> = {
  en: {
    title: "Eng. Obaid Qatan | Services",
    description:
      "All services offered by Eng. Obaid Qatan: AI Code Rescue, AI Development Supervision, Fractional CTO, Technical Co-founder, Legacy Software Modernization, Managed Cloud Operations, and Support and Maintenance, with pricing tiers and FAQs.",
  },
  ar: {
    title: "المهندس عبيد قطن | الخدمات",
    description:
      "جميع خدمات المهندس عبيد قطن: إنقاذ الأكواد بالذكاء الاصطناعي، الإشراف على تطوير الذكاء الاصطناعي، المدير التقني الجزئي، الشريك التقني المؤسس، تحديث الأنظمة القديمة، العمليات السحابية المُدارة، والدعم والصيانة، مع خطط الأسعار والأسئلة الشائعة.",
  },
  id: {
    title: "Eng. Obaid Qatan | Layanan",
    description:
      "Semua layanan yang ditawarkan oleh Eng. Obaid Qatan: AI Code Rescue, AI Development Supervision, Fractional CTO, Technical Co-founder, Legacy Software Modernization, Managed Cloud Operations, dan Support and Maintenance, dengan tingkat harga dan FAQ.",
  },
};

const base = "https://obaid.saas-tech.net";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = metadata[locale] ?? metadata.en;
  return {
    ...m,
    alternates: {
      canonical: `${base}/${locale}/services`,
      languages: {
        en: `${base}/en/services`,
        ar: `${base}/ar/services`,
        id: `${base}/id/services`,
      },
    },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar" && locale !== "id") notFound();

  return <ServicesHub locale={locale} />;
}
