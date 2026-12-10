import { RetainerPage } from "@/components/services";
import { aiDevelopmentSupervisionContent } from "@/lib/data/services/aiDevelopmentSupervision";

export async function generateMetadata() {
  return {
    title: "Obaid Qatan | AI Development Supervision",
    description:
      "Experienced review of your AI-generated code and architecture at an agreed monthly capacity: bug and security checks, practical feedback, and developer guidance — without unlimited monitoring.",
  };
}

const AiDevelopmentSupervision = () => {
  return (
    <section className="bg-background p-4">
      <RetainerPage content={aiDevelopmentSupervisionContent.en} locale="en" />
    </section>
  );
};

export default AiDevelopmentSupervision;
