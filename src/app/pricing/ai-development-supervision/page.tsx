import { RetainerPage } from "@/components/services";
import { aiDevelopmentSupervisionContent } from "@/lib/data/services/aiDevelopmentSupervision";
import { ServiceJsonLd, serviceAlternates, siteBaseUrl } from "@/lib/seo/service-json-ld";

const title = "Obaid Qatan | AI Development Supervision";
const description =
  "Experienced review of your AI-generated code and architecture at an agreed monthly capacity: bug and security checks, practical feedback, and developer guidance, without unlimited monitoring.";

export async function generateMetadata() {
  return {
    title,
    description,
    alternates: serviceAlternates("ai-development-supervision"),
    openGraph: {
      title,
      description,
      url: `${siteBaseUrl}/pricing/ai-development-supervision`,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

const AiDevelopmentSupervision = () => {
  return (
    <section className="bg-background p-4">
      <RetainerPage content={aiDevelopmentSupervisionContent.en} locale="en" />
      <ServiceJsonLd
        content={aiDevelopmentSupervisionContent.en}
        path="/pricing/ai-development-supervision"
      />
    </section>
  );
};

export default AiDevelopmentSupervision;
