import { PartnershipPage } from "@/components/services";
import { technicalCoFounderContent } from "@/lib/data/services/technicalCoFounder";
import { ServiceJsonLd, serviceAlternates, siteBaseUrl } from "@/lib/seo/service-json-ld";

const title = "Obaid Qatan | Technical Co-founder";
const description =
  "A paid technical partnership for founders who have a product vision and need an experienced technical partner to plan, architect, lead, and deliver it, paid engagements with no equity arrangement.";

export async function generateMetadata() {
  return {
    title,
    description,
    alternates: serviceAlternates("technical-co-founder"),
    openGraph: {
      title,
      description,
      url: `${siteBaseUrl}/pricing/technical-co-founder`,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

const TechnicalCoFounder = () => {
  return (
    <section className="bg-background p-4">
      <PartnershipPage content={technicalCoFounderContent.en} locale="en" />
      <ServiceJsonLd
        content={technicalCoFounderContent.en}
        path="/pricing/technical-co-founder"
      />
    </section>
  );
};

export default TechnicalCoFounder;
