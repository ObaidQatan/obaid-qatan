export function JSONLD() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Obaid Qatan",
    url: "https://obaid.saas-tech.net",
    jobTitle: "Technical Leader & Full-stack Engineer",
    alumniOf: "MS Ramaiah Institute of Technology",
    description:
      "Experienced technical leader and full-stack engineer who builds software, leads engineering, and owns delivery.",
    sameAs: [
      "https://github.com/ObaidQatan",
      "https://www.linkedin.com/in/obaid-qatan-7699bb185/",
      "https://www.instagram.com/obaid_qatan/",
      "https://www.youtube.com/@obaid_qatan_coding",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
