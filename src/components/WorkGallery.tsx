"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  Lock,
  X,
} from "lucide-react";
import { Lang, PROFILE, PROJECTS, ProjectItem, UI_COPY } from "@/data/portfolio";
import ProjectMockup from "./ProjectMockup";
import { ParallaxDepth, Reveal3D, ScrollStage3D } from "./Motion3D";

interface WorkGalleryProps {
  lang: Lang;
}

type FilterKey = "all" | "web-db" | "data-admin";

export default function WorkGallery({ lang }: WorkGalleryProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [gridMode, setGridMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const safeIndex =
    filteredProjects.length > 0
      ? ((activeIndex % filteredProjects.length) + filteredProjects.length) %
        filteredProjects.length
      : 0;

  const activeProject = filteredProjects[safeIndex];

  const handleFilterChange = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  const goPrev = () => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const getRelativeOffset = (index: number, current: number, total: number) => {
    let diff = index - current;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-black/5 bg-[#F7F8FA] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#090A0F] sm:py-32"
    >
      {/* Parallax Background Wave */}
      <ParallaxDepth
        distance={32}
        className="pointer-events-none absolute inset-0"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          fill="none"
          className="h-full w-full opacity-[0.06] dark:opacity-[0.07]"
          preserveAspectRatio="none"
        >
          <path
            d="M-60 120 C 320 20, 620 260, 1020 120 C 1250 40, 1380 160, 1520 100"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M-60 470 C 300 350, 680 560, 1060 430 C 1280 355, 1410 470, 1520 420"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </ParallaxDepth>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6">
        {/* Header Row */}
        <Reveal3D>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-neutral-500 dark:text-neutral-400">
              {UI_COPY.work.eyebrow[lang]}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-white sm:text-5xl">
              {UI_COPY.work.headline[lang]}
              <span className="typing-cursor" aria-hidden="true" />
            </h2>
            <p className="mt-3 max-w-xl text-sm text-neutral-600 dark:text-neutral-400">
              {UI_COPY.work.subtitle[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setGridMode((prev) => !prev)}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#111318] px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:opacity-90 dark:bg-white dark:text-[#090A0F]"
          >
            {gridMode ? (
              <>
                <Layers className="h-3.5 w-3.5" />
                {UI_COPY.work.viewLess[lang]}
              </>
            ) : (
              <>
                <LayoutGrid className="h-3.5 w-3.5" />
                {UI_COPY.work.viewMore[lang]}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
        </Reveal3D>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {(["all", "web-db", "data-admin"] as FilterKey[]).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleFilterChange(key)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#111318] text-white dark:bg-white dark:text-[#090A0F]"
                    : "border border-black/10 bg-white/70 text-neutral-600 hover:border-black/25 hover:text-[#111318] dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-400 dark:hover:border-white/25 dark:hover:text-white"
                }`}
              >
                {UI_COPY.work.filters[key][lang]}
              </button>
            );
          })}
        </div>

        {/* MODE 1: 3D Coverflow / Stacked Carousel inside 3D Scroll Stage */}
        {!gridMode && activeProject && (
          <ScrollStage3D tiltAngle={10} offsetY={48} className="mt-8 sm:mt-10">
            <div className="relative mx-auto flex h-[255px] items-center justify-center sm:h-[340px]">
              {/* Left Arrow (desktop) */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="absolute left-2 z-30 hidden h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#111318] shadow-lg backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#151822]/90 dark:text-white sm:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Stacked Slides */}
              <div className="relative flex h-full w-full items-center justify-center overflow-visible">
                {filteredProjects.map((project, index) => {
                  const offset = getRelativeOffset(
                    index,
                    safeIndex,
                    filteredProjects.length
                  );
                  const absOffset = Math.abs(offset);
                  const isVisible = isMobile ? absOffset <= 1 : absOffset <= 2;
                  const isCenter = offset === 0;

                  if (!isVisible) return null;

                  const step1 = isMobile ? 56 : 175;
                  const step2 = 300;

                  const translateX =
                    offset === 0
                      ? 0
                      : offset === 1
                        ? step1
                        : offset === -1
                          ? -step1
                          : offset === 2
                            ? step2
                            : -step2;

                  const scale =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.68;
                  const opacity =
                    absOffset === 0 ? 1 : absOffset === 1 ? (isMobile ? 0.45 : 0.68) : 0.35;
                  const zIndex = 20 - absOffset * 5;

                  return (
                    <motion.div
                      key={project.id}
                      animate={{
                        x: translateX,
                        scale,
                        opacity,
                        zIndex,
                      }}
                      drag={isCenter ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.25}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -45) goNext();
                        else if (info.offset.x > 45) goPrev();
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 26,
                      }}
                      onClick={() => {
                        if (isCenter) {
                          setSelectedProject(project);
                        } else {
                          setActiveIndex(index);
                        }
                      }}
                      className={`absolute h-[235px] w-[90%] max-w-[360px] cursor-pointer overflow-hidden rounded-2xl border shadow-2xl sm:h-[285px] sm:w-[440px] sm:max-w-[440px] ${
                        isCenter
                          ? "border-black/15 ring-1 ring-black/5 dark:border-white/20 dark:ring-white/10"
                          : "border-black/10 dark:border-white/10"
                      }`}
                    >
                      <ProjectMockup
                        type={project.mockupType}
                        imageUrl={project.imageUrl}
                        imageFit={project.imageFit}
                        title={project.title[lang]}
                      />
                      {!isCenter && (
                        <div className="pointer-events-none absolute inset-0 bg-black/25 dark:bg-black/40" />
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Arrow (desktop) */}
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="absolute right-2 z-30 hidden h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[#111318] shadow-lg backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#151822]/90 dark:text-white sm:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Active Project Info underneath Carousel (matching screenshot 4) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mx-auto mt-5 max-w-2xl px-1 text-center sm:mt-6"
              >
                <span className="inline-block rounded-full border border-black/10 bg-black/[0.03] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-neutral-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300">
                  {activeProject.categoryLabel[lang]} · {activeProject.year}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#111318] dark:text-white sm:text-2xl">
                  {activeProject.title[lang]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 sm:mt-2.5 sm:text-sm">
                  {activeProject.shortDesc[lang]}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#111318] underline decoration-black/30 underline-offset-4 transition-colors hover:text-blue-600 dark:text-white dark:decoration-white/35 dark:hover:text-blue-400 sm:mt-5"
                >
                  {UI_COPY.work.viewProject[lang]}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots + Mobile Prev/Next Controls */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#111318] shadow-sm dark:border-white/15 dark:bg-[#151822] dark:text-white sm:hidden"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center gap-2">
                {filteredProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select ${project.title[lang]}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === safeIndex
                        ? "w-7 bg-[#111318] dark:bg-white"
                        : "w-2 bg-black/20 hover:bg-black/40 dark:bg-white/20 dark:hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#111318] shadow-sm dark:border-white/15 dark:bg-[#151822] dark:text-white sm:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </ScrollStage3D>
        )}

        {/* MODE 2: Grid View */}
        {gridMode && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#11131A]"
              >
                <div className="h-52 w-full overflow-hidden border-b border-black/8 dark:border-white/10">
                  <ProjectMockup
                    type={project.mockupType}
                    imageUrl={project.imageUrl}
                    imageFit={project.imageFit}
                    title={project.title[lang]}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-500 dark:text-neutral-400">
                    <span>{project.categoryLabel[lang]}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#111318] group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {project.shortDesc[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-black/[0.04] px-2 py-0.5 text-[10px] font-medium text-neutral-700 dark:bg-white/[0.06] dark:text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#11131A] sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={UI_COPY.work.modal.close[lang]}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-neutral-600 hover:bg-black/10 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300 dark:hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full border border-black/10 bg-black/[0.03] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-neutral-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300">
                {selectedProject.categoryLabel[lang]} · {selectedProject.role[lang]} ·{" "}
                {selectedProject.year}
              </span>

              <h3 className="mt-3 pr-10 font-display text-2xl font-bold text-[#111318] dark:text-white">
                {selectedProject.title[lang]}
              </h3>

              {/* Preview */}
              <div className="mt-5 h-56 w-full overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 sm:h-72">
                <ProjectMockup
                  type={selectedProject.mockupType}
                  imageUrl={selectedProject.imageUrl}
                  imageFit={selectedProject.imageFit}
                  title={selectedProject.title[lang]}
                />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-neutral-500 uppercase dark:text-neutral-400">
                    {UI_COPY.work.modal.problem[lang]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {selectedProject.problem[lang]}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-neutral-500 uppercase dark:text-neutral-400">
                    {UI_COPY.work.modal.solution[lang]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {selectedProject.solution[lang]}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-5">
                <p className="text-[10px] font-bold tracking-[0.18em] text-neutral-500 uppercase dark:text-neutral-400">
                  {UI_COPY.work.modal.highlights[lang]}
                </p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights[lang].map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack & Action Links */}
              <div className="mt-5 border-t border-black/10 pt-4 dark:border-white/10">
                <p className="text-[10px] font-bold tracking-[0.18em] text-neutral-500 uppercase dark:text-neutral-400">
                  {UI_COPY.work.modal.techStack[lang]}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-black/10 bg-black/[0.03] px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        {UI_COPY.work.modal.demo[lang]}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {selectedProject.isPrivateRepo ? (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-black/[0.04] px-3.5 py-2 text-xs font-semibold text-neutral-600 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300">
                        <Lock className="h-3.5 w-3.5" />
                        {UI_COPY.work.modal.privateRepo[lang]}
                      </span>
                    ) : (
                      <a
                        href={selectedProject.repoUrl ?? PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-[#090A0F]"
                      >
                        {selectedProject.repoUrl
                          ? UI_COPY.work.modal.github[lang]
                          : UI_COPY.work.modal.githubProfile[lang]}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
