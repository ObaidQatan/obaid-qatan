import { ServicesHub } from "@/components/services-hub";

export async function generateMetadata() {
  return {
    title: "Obaid Qatan | Services",
    description:
      "All services offered by Obaid Qatan: Managed Cloud Operations, Support and Maintenance, Fractional CTO, AI Development Supervision, AI Code Rescue, Technical Co-founder, and Legacy Software Modernization, with pricing tiers and FAQs.",
    alternates: {
      canonical: "https://obaid.saas-tech.net/services",
    },
  };
}

export default function ServicesPage() {
  return <ServicesHub locale="en" />;
}
