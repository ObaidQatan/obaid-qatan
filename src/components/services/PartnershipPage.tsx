"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";

import type { PartnershipContent } from "@/lib/data/services/types";
import { ServiceCta } from "@/components/services";
import { CursorProvider } from "@/components/animate-ui/components/animate/cursor";
import { cn } from "@/lib/utils";

const container = "max-w-3xl mx-auto space-y-16 py-12";
const sectionTitle = "text-2xl font-heading font-bold mb-4";
const card =
  "rounded-lg border bg-card text-card-foreground shadow-sm p-6 space-y-3";

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="space-y-4">
      <h2 className={sectionTitle}>{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm sm:text-base text-muted-foreground">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2">
          <Check className="size-4 shrink-0 mt-1 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FaqItem({
  item,
  isOpen,
  onToggle,
}: {
  item: { q: string; a: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={cn(card)}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
      >
        <span className="font-medium">{item.q}</span>
        {isOpen ? (
          <Minus className="size-4 shrink-0 text-primary" />
        ) : (
          <Plus className="size-4 shrink-0 text-primary" />
        )}
      </button>
      {isOpen && (
        <p className="text-sm text-muted-foreground border-t pt-3">
          {item.a}
        </p>
      )}
    </div>
  );
}

export function PartnershipPage({
  content,
  locale,
}: {
  content: PartnershipContent;
  locale: "en" | "ar" | "id";
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <CursorProvider>
      <div className={cn(container)}>
        {/* Hero */}
        <header className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold">
            {content.hero.title}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {content.hero.subtitle}
          </p>
          <ServiceCta cta={content.cta} locale={locale} />
        </header>

        {/* Who this is for */}
        <Section title={content.whoFor.heading}>
          <div className={cn(card)}>
            <BulletList items={content.whoFor.items} />
          </div>
        </Section>

        {/* What to expect */}
        <Section title={content.whatToExpect.heading}>
          <div className="space-y-4 text-sm sm:text-base text-muted-foreground">
            {content.whatToExpect.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Section>

        {/* What I bring */}
        <Section title={content.whatIBring.heading}>
          <div className={cn(card)}>
            <BulletList items={content.whatIBring.items} />
          </div>
        </Section>

        {/* Responsibilities: partner owns vs client remains */}
        <Section title={content.responsibilities.heading}>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className={cn(card)}>
              <h3 className="font-heading font-semibold">
                {content.responsibilities.partnerHeading}
              </h3>
              <BulletList items={content.responsibilities.partner} />
            </div>
            <div className={cn(card)}>
              <h3 className="font-heading font-semibold">
                {content.responsibilities.clientHeading}
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-muted-foreground">
                {content.responsibilities.client.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <Minus className="size-4 shrink-0 mt-1 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Engagement model */}
        <Section title={content.engagementModel.heading}>
          <div className={cn(card)}>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground">
              {content.engagementModel.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </Section>

        {/* How we work */}
        <Section title={content.howWeWork.heading}>
          <ol className="space-y-3">
            {content.howWeWork.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {i + 1}
                </span>
                <span className="text-sm sm:text-base text-muted-foreground">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        {/* Pricing */}
        <Section title={content.pricing.heading}>
          <p className="text-sm sm:text-base text-muted-foreground">
            {content.pricing.intro}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.pricing.tiers.map((tier) => (
              <div key={tier.name} className={cn(card, "flex flex-col")}>
                <h3 className="text-lg font-heading font-semibold">
                  {tier.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {tier.involvement}
                </p>
                <p className="text-xl font-bold">
                  <span dir="ltr">{tier.price}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {tier.description}
                </p>
                <BulletList items={tier.features} />
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {content.pricing.note}
          </p>
        </Section>

        {/* FAQ */}
        <Section title={content.faq.heading}>
          <div className="space-y-3">
            {content.faq.items.map((item, i) => (
              <FaqItem
                key={i}
                item={item}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </Section>

        {/* Closing CTA */}
        <ServiceCta cta={content.cta} locale={locale} />
      </div>
    </CursorProvider>
  );
}
