import { ProjectPage } from "@/components/services";
import { aiCodeRescueContent } from "@/lib/data/services/aiCodeRescue";
import { ServiceJsonLd, serviceAlternates, siteBaseUrl } from "@/lib/seo/service-json-ld";

const title = "Obaid Qatan | AI Code Rescue";
const description =
  "Paid technical assessment of AI-built applications, findings, prioritized risks, and a practical repair plan, followed by separately scoped repair and productionization work.";

export async function generateMetadata() {
  return {
    title,
    description,
    alternates: serviceAlternates("ai-code-rescue"),
    openGraph: {
      title,
      description,
      url: `${siteBaseUrl}/pricing/ai-code-rescue`,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

const AiCodeRescue = () => {
  return (
    <section className="bg-background p-4">
      <ProjectPage content={aiCodeRescueContent.en} locale="en" />
      <ServiceJsonLd content={aiCodeRescueContent.en} path="/pricing/ai-code-rescue" />
    </section>
  );
};

export default AiCodeRescue;
