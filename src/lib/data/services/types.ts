export type L10n<T> = Record<"en" | "ar" | "id", T>;

export interface ServiceTier {
  name: string;
  involvement: string;
  price: string;
  description: string;
  features: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CtaContent {
  serviceName: string; // e.g. "Fractional CTO" (localized)
  buttonLabel: string; // e.g. "Book a Free 30-Minute Meeting" (localized)
  smallPrint: string; // small-print, translated
  afterPayment: { heading: string; steps: string[] };
}

// Template A — Fractional CTO, AI Development Supervision
export interface RetainerContent {
  cta: CtaContent;
  hero: { title: string; subtitle: string };
  whoFor: { heading: string; items: string[] };
  problem: { heading: string; items: string[] };
  whatToExpect: { heading: string; paragraphs: string[] };
  responsibilities: {
    heading: string;
    includedHeading: string;
    included: string[];
    excludedHeading: string;
    excluded: string[];
  };
  deliverables: { heading: string; items: string[] };
  plans: {
    heading: string;
    intro: string;
    tiers: ServiceTier[];
    note: string;
  };
  howItWorks: { heading: string; steps: string[] };
  faq: { heading: string; items: FaqItem[] };
}

// Template B — AI Code Rescue, Legacy Software Modernization
export interface ProjectContent {
  cta: CtaContent;
  hero: { title: string; subtitle: string };
  warningSigns: { heading: string; items: string[] };
  whatAddressed: { heading: string; items: string[] };
  whatToExpect: { heading: string; paragraphs: string[] };
  assessment: { heading: string; paragraphs: string[] };
  process: { heading: string; phases: { title: string; description: string }[] };
  deliverables: { heading: string; items: string[] };
  pricing: {
    heading: string;
    intro: string;
    groups: {
      groupName: string;
      groupNote: string;
      tiers: ServiceTier[];
    }[];
    note: string;
  };
  examples?: { heading: string; paragraphs: string[] }; // omit unless honestly supported
  faq: { heading: string; items: FaqItem[] };
}

// Template C — Technical Co-founder
export interface PartnershipContent {
  cta: CtaContent;
  hero: { title: string; subtitle: string };
  whoFor: { heading: string; items: string[] };
  whatToExpect: { heading: string; paragraphs: string[] };
  whatIBring: { heading: string; items: string[] };
  responsibilities: {
    heading: string;
    partnerHeading: string;
    partner: string[];
    clientHeading: string;
    client: string[];
  };
  engagementModel: { heading: string; paragraphs: string[] };
  howWeWork: { heading: string; steps: string[] };
  pricing: {
    heading: string;
    intro: string;
    tiers: ServiceTier[];
    note: string;
  };
  faq: { heading: string; items: FaqItem[] };
}
