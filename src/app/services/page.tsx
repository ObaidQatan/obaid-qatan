import { ServicesHub } from "@/components/services-hub";

export async function generateMetadata() {
  return {
    title: "Eng. Obaid Qatan | Services",
    description:
      "All services offered by Eng. Obaid Qatan: AI Code Rescue, AI Development Supervision, Fractional CTO, Technical Co-founder, Legacy Software Modernization, Managed Cloud Operations, and Support and Maintenance, with pricing tiers and FAQs.",
    alternates: {
      canonical: "https://obaid.saas-tech.net/services",
    },
  };
}

export default function ServicesPage() {
  return <ServicesHub locale="en" />;
}
