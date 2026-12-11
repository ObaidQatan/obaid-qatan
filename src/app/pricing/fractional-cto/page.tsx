import { RetainerPage } from "@/components/services";
import { fractionalCtoContent } from "@/lib/data/services/fractionalCto";
import { ServiceJsonLd, serviceAlternates, siteBaseUrl } from "@/lib/seo/service-json-ld";

const title = "Obaid Qatan | Fractional CTO";
const description =
  "Senior technical leadership on a monthly retainer: architecture decisions, developer guidance, risk prioritization, and delivery oversight, without hiring a full-time CTO.";

export async function generateMetadata() {
  return {
    title,
    description,
    alternates: serviceAlternates("fractional-cto"),
    openGraph: {
      title,
      description,
      url: `${siteBaseUrl}/pricing/fractional-cto`,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

const FractionalCto = () => {
  return (
    <section className="bg-background p-4">
      <RetainerPage content={fractionalCtoContent.en} locale="en" />
      <ServiceJsonLd content={fractionalCtoContent.en} path="/pricing/fractional-cto" />
    </section>
  );
};

export default FractionalCto;
