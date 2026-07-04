"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Youtube,
  Instagram,
  ArrowRight,
  Monitor,
  GraduationCap,
  Flame,
  Rocket,
  Star,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CursorFollow } from "../animate-ui/components/animate/cursor";
import { useBrand, BRAND_AVATARS } from "../brand-provider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/animate-ui/components/animate/tooltip";
import { CursorTrigger } from "../animate-ui/primitives/animate/cursor";

const roles = [
  {
    key: "item.webDeveloper",
    icon: Monitor,
    emoji: "🖥️",
    className:
      "px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20",
  },
  {
    key: "item.computerScienceEngineer",
    icon: GraduationCap,
    emoji: "🏫",
    className:
      "px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold border border-border",
  },
];

const features = [
  { key: "feature.keepLearning", icon: Flame, emoji: "❤️‍🔥" },
  { key: "feature.willingToContribute", icon: Rocket, emoji: "🚀" },
  { key: "feature.amazedBySeniors", icon: Star, emoji: "🤩" },
  { key: "feature.mvcFan", icon: Sparkles, emoji: "✨" },
];

function AvatarGlare({ active, reverse }: { active: boolean; reverse?: boolean }) {
  return (
    <motion.div
      className={cn(
        "absolute -inset-full bg-gradient-to-tr from-transparent via-white/30 to-transparent pointer-events-none",
        reverse && "scale-x-[-1]",
      )}
      initial={false}
      animate={{
        x: active ? "100%" : "-100%",
        y: active ? "-100%" : "100%",
        opacity: active ? 1 : 0,
      }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    />
  );
}

export function Hero() {
  const t = useTranslations("common");
  const { brand } = useBrand();
  const [isHovered, setIsHovered] = useState(false);
  const isPremium = brand === "default";

  const socialLinks = [
    {
      id: "github",
      icon: Github,
      url: "https://github.com/ObaidQatan",
      color: "hover:text-[#2dba4e]",
    },
    {
      id: "linkedin",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/obaid-qatan-7699bb185/",
      color: "hover:text-[#0a66c2]",
    },
    {
      id: "youtube",
      icon: Youtube,
      url: "https://www.youtube.com/@obaid_qatan_coding",
      color: "hover:text-[#ff0000]",
    },
    {
      id: "instagram",
      icon: Instagram,
      url: "https://www.instagram.com/obaid_qatan",
      color: "hover:text-[#e4405f]",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center px-6 lg:px-12 py-20 overflow-hidden"
    >
      <CursorFollow>@{t("appName")}</CursorFollow>
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl opacity-50" />

      <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
        <div className="flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center">
              <h1 className="text-4xl lg:text-7xl font-heading font-black tracking-tight leading-[1.1]">
                {t("hiObaidHere")}{" "}
              </h1>
              <motion.div
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 1, // Optional: pause between waves for a more natural feel
                  ease: "easeInOut",
                }}
                style={{
                  originX: "bottom",
                  originY: "right",
                  transformOrigin: "bottom right",
                }}
                className="text-4xl lg:text-7xl font-heading font-black tracking-tight leading-[1.1]"
              >
                👋
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-4"
          >
            {roles.map((role) => {
              const base = t(role.key)
                .replace("-", "")
                .replace("⚉", "")
                .trim();
              const label = isPremium
                ? base.replace(role.emoji, "").trim()
                : base;
              const Icon = role.icon;

              return (
                <span key={role.key} className={role.className}>
                  {isPremium && <Icon className="inline w-4 h-4 me-2" />}
                  {label}
                </span>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4 max-w-xl"
          >
            {features.map((feature) => {
              const base = t(feature.key)
                .replace("-", "")
                .replace("⚉", "")
                .trim();
              const label = isPremium
                ? base.replace(feature.emoji, "").trim()
                : base;
              const Icon = feature.icon;

              return (
                <p
                  key={feature.key}
                  className="text-lg text-muted-foreground flex items-center gap-3"
                >
                  {isPremium && (
                    <Icon className="w-5 h-5 text-primary shrink-0" />
                  )}
                  {label}
                </p>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-6 items-center pt-8"
          >
            <Button
              size="lg"
              className="rounded-full px-8 h-14 text-base font-bold group"
              asChild
              aria-label="portfolio-button"
            >
              <a href="#projects" aria-label="portfolio-link">
                {t("portfolio")}
                <ArrowRight className="ms-2 w-5 h-5 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
              </a>
            </Button>

            <div className="flex gap-4">
              <TooltipProvider openDelay={100}>
                {socialLinks.map((social) => (
                  <Tooltip key={social.id}>
                    <TooltipTrigger>
                      <CursorTrigger asChild type="pointer">
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t(`social.${social.id}`)}
                          className={cn(
                            "w-12 h-12 flex items-center justify-center rounded-full border border-border bg-card/50 transition-all hover:scale-110",
                            social.color,
                          )}
                        >
                          <social.icon className="w-5 h-5" />
                        </a>
                      </CursorTrigger>
                    </TooltipTrigger>
                    <TooltipContent className="flex items-center gap-2">
                      {t(`social.${social.id}`)}
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className="relative group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="absolute -inset-4 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-colors" />

          {/* Glass-effect avatar wrapper with vertical coin-flip */}
          <div className="[perspective:1000px]">
            <motion.div
              className="relative w-64 h-64 lg:w-96 lg:h-96 [transform-style:preserve-3d]"
              animate={{ rotateY: brand === "default" ? 0 : 180 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {/* Front wrapper — Premium */}
              <div
                className={cn(
                  "absolute inset-0 rounded-full overflow-hidden shadow-2xl",
                  "border border-white/30 ring-1 ring-white/20",
                  "backdrop-blur-sm bg-card/20",
                  "[backface-visibility:hidden]",
                )}
              >
                <Image
                  src={BRAND_AVATARS.default}
                  alt="Obaid Qatan"
                  fill
                  priority
                  suppressHydrationWarning
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <AvatarGlare active={isHovered} />
              </div>

              {/* Back wrapper — Legacy */}
              <div
                className={cn(
                  "absolute inset-0 rounded-full overflow-hidden shadow-2xl",
                  "border border-white/30 ring-1 ring-white/20",
                  "backdrop-blur-sm bg-card/20",
                  "[backface-visibility:hidden] [transform:rotateY(180deg)]",
                )}
              >
                <Image
                  src={BRAND_AVATARS.legacy}
                  alt="Obaid Qatan"
                  fill
                  priority
                  suppressHydrationWarning
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <AvatarGlare active={isHovered} reverse />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
