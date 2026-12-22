"use client";

import { MessageCircle, Mail } from "lucide-react";

import type { CtaContent } from "@/lib/data/services/types";
import { CONTACT_EMAIL, whatsappMeetingLink } from "@/lib/data/services/contact";
import { CursorTrigger } from "@/components/animate-ui/primitives/animate/cursor";
import { cn } from "@/lib/utils";

interface ServiceCtaProps {
  cta: CtaContent;
  locale: "en" | "ar" | "id";
  /** "compact" renders only the buttons + small-print (used near the hero);
   *  "full" (default) also renders the after-payment block. */
  variant?: "full" | "compact";
}

const buttonClasses =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all cursor-pointer outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6";

export function ServiceCta({ cta, locale, variant = "full" }: ServiceCtaProps) {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    cta.serviceName,
  )}`;

  return (
    <section className="w-full max-w-3xl mx-auto space-y-6 py-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <CursorTrigger type="pointer" asChild>
          <a
            href={whatsappMeetingLink(cta.serviceName, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonClasses)}
            aria-label={cta.buttonLabel}
          >
            <MessageCircle className="size-4 shrink-0" />
            {cta.buttonLabel}
          </a>
        </CursorTrigger>
        <a
          href={mailto}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <Mail className="size-3.5 shrink-0" />
          {CONTACT_EMAIL}
        </a>
      </div>

      <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
        {cta.smallPrint}
      </p>

      {variant === "full" && (
        <div className="space-y-3">
          <h3 className="text-lg font-heading font-bold">
            {cta.afterPayment.heading}
          </h3>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-muted-foreground">
            {cta.afterPayment.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
