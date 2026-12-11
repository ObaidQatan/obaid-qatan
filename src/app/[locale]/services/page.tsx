import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServicesHub } from "@/components/services-hub";

const metadata: Record<string, { title: string; description: string }> = {
  en: {
    title: "Obaid Qatan | Services",
    description:
      "All services offered by Obaid Qatan: Managed Cloud Operations, Support and Maintenance, Fractional CTO, AI Development Supervision, AI Code Rescue, Technical Co-founder, and Legacy Software Modernization, with pricing tiers and FAQs.",
  },
  ar: {
    title: "عبيد قطان | الخدمات",
    description:
      "جميع خدمات عبيد قطان: العمليات السحابية المُدارة، الدعم والصيانة، المدير التقني الجزئي، الإشراف على تطوير الذكاء الاصطناعي، إنقاذ الشيفرة البرمجية، الشريك التقني المؤسس، وتحديث البرمجيات القديمة، مع خطط الأسعار والأسئلة الشائعة.",
  },
  id: {
    title: "Obaid Qatan | Layanan",
    description:
      "Semua layanan yang ditawarkan oleh Obaid Qatan: Managed Cloud Operations, Support and Maintenance, Fractional CTO, AI Development Supervision, AI Code Rescue, Technical Co-founder, dan Legacy Software Modernization, dengan tingkat harga dan FAQ.",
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
