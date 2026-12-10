import { ProjectPage } from "@/components/services";
import { legacyModernizationContent } from "@/lib/data/services/legacyModernization";

export async function generateMetadata() {
  return {
    title: "Obaid Qatan | Legacy Software Modernization",
    description:
      "Assessment and phased modernization of existing software: outdated code, difficult integrations, and careful data migration — scoped to your actual system and business needs.",
  };
}

const LegacySoftwareModernization = () => {
  return (
    <section className="bg-background p-4">
      <ProjectPage content={legacyModernizationContent.en} locale="en" />
    </section>
  );
};

export default LegacySoftwareModernization;
