import { ProjectPage } from "@/components/services";
import { aiCodeRescueContent } from "@/lib/data/services/aiCodeRescue";

export async function generateMetadata() {
  return {
    title: "Obaid Qatan | AI Code Rescue",
    description:
      "Paid technical assessment of AI-built applications — findings, prioritized risks, and a practical repair plan — followed by separately scoped repair and productionization work.",
  };
}

const AiCodeRescue = () => {
  return (
    <section className="bg-background p-4">
      <ProjectPage content={aiCodeRescueContent.en} locale="en" />
    </section>
  );
};

export default AiCodeRescue;
