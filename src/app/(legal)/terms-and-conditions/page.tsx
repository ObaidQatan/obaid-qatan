import TermsAndConditionsContent from "@/components/sections/TermsAndConditionsContent";

export async function generateMetadata() {
  return {
    title: "Obaid Qatan | Terms and Conditions",
  };
}

const TermsAndConditions = () => {
  return (
    <section className="bg-background p-4">
      <TermsAndConditionsContent />
    </section>
  );
};

export default TermsAndConditions;
