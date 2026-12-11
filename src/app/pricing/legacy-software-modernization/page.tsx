import { ProjectPage } from "@/components/services";
import { legacyModernizationContent } from "@/lib/data/services/legacyModernization";
import { ServiceJsonLd, serviceAlternates, siteBaseUrl } from "@/lib/seo/service-json-ld";

const title = "Obaid Qatan | Legacy Software Modernization";
const description =
  "Assessment and phased modernization of existing software: outdated code, difficult integrations, and careful data migration, scoped to your actual system and business needs.";

export async function generateMetadata() {
  return {
    title,
    description,
    alternates: serviceAlternates("legacy-software-modernization"),
    openGraph: {
      title,
      description,
      url: `${siteBaseUrl}/pricing/legacy-software-modernization`,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}

const LegacySoftwareModernization = () => {
  return (
    <section className="bg-background p-4">
      <ProjectPage content={legacyModernizationContent.en} locale="en" />
      <ServiceJsonLd
        content={legacyModernizationContent.en}
        path="/pricing/legacy-software-modernization"
      />
    </section>
  );
};

export default LegacySoftwareModernization;
