"use client";

import { useState } from "react";
import { AlertTriangle, Check } from "lucide-react";

import type { ProjectContent } from "@/lib/data/services/types";
import { FaqItem, LinkedText, ServiceCta } from "@/components/services";
import { CurrencyScope } from "@/components/services/currency-scope";
import { CurrencyToggle } from "@/components/services/currency-toggle";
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

function BulletList({
  items,
  locale,
}: {
  items: string[];
  locale: "en" | "ar" | "id";
}) {
  return (
    <ul className="space-y-2 text-sm sm:text-base text-muted-foreground">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2">
          <Check className="size-4 shrink-0 mt-1 text-primary" />
          <span>
            <LinkedText text={item} locale={locale} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectPage({
  content,
  locale,
}: {
  content: ProjectContent;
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
          <ServiceCta cta={content.cta} locale={locale} variant="compact" />
        </header>

        {/* Recognizable warning signs */}
        <Section title={content.warningSigns.heading}>
          <div className={cn(card)}>
            <ul className="space-y-2 text-sm sm:text-base text-muted-foreground">
              {content.warningSigns.items.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <AlertTriangle className="size-4 shrink-0 mt-1 text-primary" />
                  <span>
                    <LinkedText text={item} locale={locale} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* What can be addressed */}
        <Section title={content.whatAddressed.heading}>
          <div className={cn(card)}>
            <BulletList items={content.whatAddressed.items} locale={locale} />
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

        {/* Assessment / discovery */}
        <Section title={content.assessment.heading}>
          <div className="space-y-4 text-sm sm:text-base text-muted-foreground">
            {content.assessment.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Section>

        {/* Execution process */}
        <Section title={content.process.heading}>
          <div className="space-y-3">
            {content.process.phases.map((phase, i) => (
              <div key={i} className={cn(card)}>
                <div className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {i + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-heading font-semibold">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Deliverables */}
        <Section title={content.deliverables.heading}>
          <div className={cn(card)}>
            <BulletList items={content.deliverables.items} locale={locale} />
          </div>
        </Section>

        {/* Pricing */}
        <Section title={content.pricing.heading}>
          <div className="flex justify-end">
            <CurrencyToggle />
          </div>
          <CurrencyScope>
          <p className="text-sm sm:text-base text-muted-foreground">
            {content.pricing.intro}
          </p>
          <div className="space-y-8">
            {content.pricing.groups.map((group) => (
              <div key={group.groupName} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-heading font-semibold">
                    {group.groupName}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {group.groupNote}
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.tiers.map((tier) => (
                    <div key={tier.name} className={cn(card, "flex flex-col")}>
                      <h4 className="text-lg font-heading font-semibold">
                        {tier.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {tier.involvement}
                      </p>
                      <p className="text-xl font-bold">
                        <span dir="ltr">{tier.price}</span>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {tier.description}
                      </p>
                      <BulletList items={tier.features} locale={locale} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {content.pricing.note}
          </p>
          </CurrencyScope>
          <ServiceCta cta={content.cta} locale={locale} />
        </Section>

        {/* Examples (only when present) */}
        {content.examples && (
          <Section title={content.examples.heading}>
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground">
              {content.examples.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Section>
        )}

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
        <ServiceCta cta={content.cta} locale={locale} variant="compact" />
      </div>
    </CursorProvider>
  );
}
