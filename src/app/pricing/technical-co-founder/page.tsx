import { PartnershipPage } from "@/components/services";
import { technicalCoFounderContent } from "@/lib/data/services/technicalCoFounder";

export async function generateMetadata() {
  return {
    title: "Obaid Qatan | Technical Co-founder",
    description:
      "A paid technical partnership for founders who have a product vision and need an experienced technical partner to plan, architect, lead, and deliver it — paid engagements with no equity arrangement.",
  };
}

const TechnicalCoFounder = () => {
  return (
    <section className="bg-background p-4">
      <PartnershipPage content={technicalCoFounderContent.en} locale="en" />
    </section>
  );
};

export default TechnicalCoFounder;
