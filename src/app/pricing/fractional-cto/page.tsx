import { RetainerPage } from "@/components/services";
import { fractionalCtoContent } from "@/lib/data/services/fractionalCto";

export async function generateMetadata() {
  return {
    title: "Obaid Qatan | Fractional CTO",
    description:
      "Senior technical leadership on a monthly retainer: architecture decisions, developer guidance, risk prioritization, and delivery oversight — without hiring a full-time CTO.",
  };
}

const FractionalCto = () => {
  return (
    <section className="bg-background p-4">
      <RetainerPage content={fractionalCtoContent.en} locale="en" />
    </section>
  );
};

export default FractionalCto;
