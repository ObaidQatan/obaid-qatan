"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cloud,
  Wrench,
  Briefcase,
  Bot,
  LifeBuoy,
  Rocket,
  RefreshCcw,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { CursorTrigger } from "../animate-ui/primitives/animate/cursor";

const services: {
  slug: string;
  nameKey: string;
  descKey: string;
  icon: LucideIcon;
}[] = [
  {
    slug: "ai-code-rescue",
    nameKey: "aiCodeRescue",
    descKey: "servicesCard.aiCodeRescue",
    icon: LifeBuoy,
  },
  {
    slug: "ai-development-supervision",
    nameKey: "aiDevelopmentSupervision",
    descKey: "servicesCard.aiDevelopmentSupervision",
    icon: Bot,
  },
  {
    slug: "fractional-cto",
    nameKey: "fractionalCto",
    descKey: "servicesCard.fractionalCto",
    icon: Briefcase,
  },
  {
    slug: "technical-co-founder",
    nameKey: "technicalCoFounder",
    descKey: "servicesCard.technicalCoFounder",
    icon: Rocket,
  },
  {
    slug: "legacy-software-modernization",
    nameKey: "legacySoftwareModernization",
    descKey: "servicesCard.legacySoftwareModernization",
    icon: RefreshCcw,
  },
  {
    slug: "mco",
    nameKey: "managedCloudOperations",
    descKey: "servicesCard.mco",
    icon: Cloud,
  },
  {
    slug: "sam",
    nameKey: "supportAndMaintenance",
    descKey: "servicesCard.sam",
    icon: Wrench,
  },
];

export function Services() {
  const t = useTranslations("common");

  return (
    <section id="services" className="py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="space-y-4">
          <h2 className="text-3xl font-heading font-bold text-primary">
            {t("servicesHeading")}
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            {t("servicesIntro")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <CursorTrigger key={service.slug} asChild type="pointer">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative rounded-2xl border border-border bg-card p-6 flex flex-col gap-4 transition-colors hover:border-primary/50"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-heading font-bold">
                    {t(service.nameKey)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {t(service.descKey)}
                  </p>
                  <Link
                    href={`/pricing/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
                  >
                    {t("servicesCard.learnMore")}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </CursorTrigger>
            );
          })}
        </div>
      </div>
    </section>
  );
}
