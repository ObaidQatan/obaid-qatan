"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { skillCategories, fieldOfInterest } from "@/lib/data/profile";
import { CursorTrigger } from "../animate-ui/primitives/animate/cursor";

export function Skills() {
  const t = useTranslations("profile");

  return (
    <section id="skills" className="py-24 px-6 lg:px-12 bg-card/30 relative">
      <div className="max-w-6xl mx-auto space-y-20">
        <div className="space-y-4">
          <h2 className="text-3xl font-heading font-bold text-primary">
            {t("skills") || "Skills & Tools"}
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        {/* Field of Interest */}
        <div className="space-y-8">
          <h3 className="text-xl font-semibold text-muted-foreground uppercase tracking-wider">
            {t("fieldOfInterest") || "Field of Interest"}
          </h3>
          <div className="flex flex-wrap gap-4">
            {fieldOfInterest.map((field, index) => (
              <motion.span
                key={field.interest}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-sm font-medium text-primary"
              >
                {t(field.interest)}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Skill Categories */}
        {skillCategories.map((category) => (
          <div key={category.key} className="space-y-8">
            <h3 className="text-xl font-semibold text-muted-foreground uppercase tracking-wider">
              {t(`skillCat.${category.key}`)}
            </h3>
            <div className="flex flex-wrap gap-4">
              {category.skills.map((skill, index) => (
                <CursorTrigger key={skill.name} asChild type="pointer">
                  <motion.a
                    href={skill.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.2, delay: index * 0.02 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 hover:border-primary/50 transition-colors group"
                  >
                    <div className="relative w-5 h-5">
                      <Image
                        src={skill.img}
                        alt={skill.name}
                        fill
                        className="object-contain grayscale group-hover:grayscale-0 transition-all"
                      />
                    </div>
                    <span className="text-xs font-medium">{skill.name}</span>
                  </motion.a>
                </CursorTrigger>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
