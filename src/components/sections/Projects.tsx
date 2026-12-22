"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { portfolio } from "@/lib/data/portfolio";
import { useState } from "react";
import {
  Dialog,
  DialogCloseStyled,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Pin, ZoomIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import PointerEffectGuard from "../ui/pointer-effect-guard";
import { startCase, truncate } from "lodash";
import { CursorTrigger } from "../animate-ui/primitives/animate/cursor";
import { cn } from "@/lib/utils";
import { ProjectVideo } from "./ProjectVideo";
import type { PortfolioItem, PortfolioLocale } from "@/types";
import {
  PINNED_PROJECT_IDS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/lib/constants";

const PROJECT_FILTERS: ProjectCategory[] = [
  "mobile",
  "dashboard",
  "ai",
  "desktop",
];

function getProjectThumbnail(project: PortfolioItem, locale: string) {
  return (
    project.thumbnailsByLocale?.[locale as PortfolioLocale] ??
    project.thumbnailsByLocale?.en ??
    project.thumbnailUrl
  );
}

function getProjectImages(project: PortfolioItem, locale: string) {
  return (
    project.imagesByLocale?.[locale as PortfolioLocale] ??
    project.imagesByLocale?.en ??
    project.imagesUrls
  );
}

export function Projects() {
  const t = useTranslations("portfolio");
  const locale = useLocale();
  const [selectedProject, setSelectedProject] = useState<
    (typeof portfolio)[0] | null
  >(null);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | null>(
    null,
  );

  const isPinned = (project: PortfolioItem) =>
    PINNED_PROJECT_IDS.includes(project.id);

  const visibleProjects = portfolio
    .filter(
      (project) =>
        !activeFilter ||
        (PROJECT_CATEGORIES[project.id] ?? []).includes(activeFilter),
    )
    .sort((a, b) => {
      const aIndex = PINNED_PROJECT_IDS.indexOf(a.id);
      const bIndex = PINNED_PROJECT_IDS.indexOf(b.id);
      if (aIndex === -1 && bIndex === -1) return 0;
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });

  const activeImages = selectedProject
    ? getProjectImages(selectedProject, locale)
    : [];

  return (
    <section id="projects" className="py-24 px-6 lg:px-12 bg-card/30">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="space-y-4">
          <h2 className="text-3xl font-heading font-bold text-primary">
            {startCase(t("portfolio")) || "Featured Projects"}
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
          <div className="flex flex-wrap gap-2 pt-2">
            <Button
              variant={activeFilter === null ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(null)}
            >
              {t("all")}
            </Button>
            {PROJECT_FILTERS.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() =>
                  setActiveFilter(activeFilter === filter ? null : filter)
                }
              >
                {t(filter)}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {visibleProjects.map((project, index) => (
            <CursorTrigger key={project.id} asChild type="pointer">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.5) }}
                className="group relative aspect-video rounded-2xl overflow-hidden border border-border bg-card cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getProjectThumbnail(project, locale)}
                  alt={t(project.title)}
                  loading="lazy"
                  decoding="async"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04] w-full h-full absolute inset-0"
                />
                {isPinned(project) && (
                  <div className="absolute top-3 start-3 z-10">
                    <Badge className="gap-1 bg-primary text-primary-foreground border-primary/20 opacity-80 max-sm:px-1.5 max-sm:py-0 max-sm:text-[10px] max-sm:gap-0.5">
                      <Pin className="w-3 h-3 max-sm:w-2 max-sm:h-2" />
                      {t("pinned")}
                    </Badge>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <h3 className="text-white font-bold text-lg mb-2">
                    {truncate(t(project.title), { length: 60 })}
                  </h3>
                  <div className="flex gap-2 mt-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </CursorTrigger>
          ))}
        </div>
      </div>

      {!!selectedProject && (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open) setSelectedProject(null);
          }}
        >
          <DialogContent
            className="w-[min(90vw,896px)] sm:max-w-[unset] max-h-[90vh] overflow-y-auto"
            showCloseButton={false}
            blurredOverlay
          >
            {selectedProject && (
              <>
                <CursorTrigger asChild type="pointer">
                  <DialogCloseStyled onClick={() => setSelectedProject(null)} />
                </CursorTrigger>
                <DialogHeader>
                  <DialogTitle className="text-2xl max-sm:text-xl max-sm:text-start font-heading font-bold pr-8">
                    {t(selectedProject.title)}
                  </DialogTitle>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {isPinned(selectedProject) && (
                      <Badge className="gap-1 bg-primary text-primary-foreground border-primary/20 opacity-80">
                        <Pin className="w-3 h-3" />
                        {t("pinned")}
                      </Badge>
                    )}
                    {selectedProject.tags.map((tag: { name: string }) => (
                      <Badge
                        key={tag.name}
                        variant="secondary"
                        className="bg-primary/10 text-primary border-primary/20"
                      >
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                </DialogHeader>

                <div className="space-y-6 mt-6 max-sm:overflow-x-hidden">
                  {selectedProject.videoUrl ? (
                    <ProjectVideo
                      key={`${selectedProject.id}-${locale}`}
                      videoUrl={selectedProject.videoUrl}
                      posterUrl={getProjectThumbnail(selectedProject, locale)}
                      title={t(selectedProject.title)}
                      playLabel={t("watch demo")}
                      pauseLabel={t("pause video")}
                      muteLabel={t("mute video")}
                      unmuteLabel={t("unmute video")}
                    />
                  ) : (
                    <div className="relative aspect-video rounded-xl overflow-hidden border shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getProjectThumbnail(selectedProject, locale)}
                        alt={t(selectedProject.title)}
                        className="object-cover absolute inset-0 w-full h-full"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                      <h4 className="font-bold text-lg">
                        {t("about the project")}
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {t(selectedProject.description)}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-bold text-lg">{t("details")}</h4>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex justify-between border-b pb-2">
                          <span>{t("role")}</span>
                          <span className="text-foreground font-semibold">
                            {selectedProject.role}
                          </span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                          <span>{t("date")}</span>
                          <span className="text-foreground font-semibold">
                            {new Date(
                              selectedProject.createdAt,
                            ).toLocaleDateString(locale, {
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 pt-4">
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="live-demo"
                          className={cn(
                            "w-full gap-4",
                            !selectedProject.liveUrl && "hidden",
                          )}
                        >
                          <Button
                            variant="default"
                            aria-label="live-demo"
                            className={cn("w-full gap-4")}
                          >
                            <ExternalLink className="h-4 w-4" />{" "}
                            {t("live demo")}
                          </Button>
                        </a>
                        <a
                          href={selectedProject.sourceCodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "w-full gap-4",
                            !selectedProject.sourceCodeUrl && "hidden",
                          )}
                        >
                          <Button
                            variant="outline"
                            aria-label="source-code"
                            className={cn("w-full gap-4")}
                          >
                            <Github className="h-4 w-4" /> {t("source code")}
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>

                  {activeImages.length > 0 && (
                    <div className="space-y-4 pt-4">
                      <h4 className="font-bold text-lg">{t("gallery")}</h4>
                      <PhotoProvider
                        overlayRender={() => <PointerEffectGuard />}
                      >
                        <div className="flex flex-wrap items-start gap-4 max-sm:max-w-full max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:py-2">
                          {activeImages.map((url: string, i: number) => (
                            <PhotoView key={url} src={url}>
                              <Button
                                variant="outline"
                                className="h-28 w-auto shrink-0 overflow-hidden rounded-lg border p-0 transition-transform hover:scale-[1.03]"
                                aria-label={`${t(selectedProject.title)} - ${i + 1}`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={url}
                                  alt={`${t(selectedProject.title)} ${i + 1}`}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-auto max-w-none object-cover"
                                />
                              </Button>
                            </PhotoView>
                          ))}
                        </div>
                      </PhotoProvider>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
