"use client";

import { motion } from "framer-motion";
import { Code2, Database, FileSpreadsheet, FolderKanban } from "lucide-react";
import { Lang, UI_COPY } from "@/data/portfolio";
import { Reveal3D, ScrollStage3D, Tilt3DCard } from "./Motion3D";
import { TechBrandIcon, TechIconKey } from "./TechIcons";

interface CapabilitiesProps {
  lang: Lang;
}

const TECH_STACK: { id: TechIconKey; name: string }[] = [
  { id: "laravel", name: "Laravel" },
  { id: "php", name: "PHP" },
  { id: "mysql", name: "MySQL" },
  { id: "oracle", name: "Oracle SQL" },
  { id: "react", name: "React" },
  { id: "nextjs", name: "Next.js" },
  { id: "typescript", name: "TypeScript" },
  { id: "tailwind", name: "Tailwind" },
  { id: "excel", name: "Excel" },
  { id: "google", name: "Workspace" },
  { id: "firebase", name: "Firebase" },
  { id: "git", name: "Git" },
];

export default function Capabilities({ lang }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden border-t border-black/5 bg-[#F2F4F7] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#090A0F] sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Heading + Real Brand SVG Tech Stack Grid */}
          <Reveal3D className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-neutral-500 dark:text-neutral-400">
              {UI_COPY.capabilities.eyebrow[lang]}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-white sm:text-4xl">
              {UI_COPY.capabilities.headline[lang]}
              <span className="typing-cursor" aria-hidden="true" />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {UI_COPY.capabilities.subtitle[lang]}
            </p>

            {/* 4-Column Real Vector Logo Grid */}
            <div className="mt-8 grid grid-cols-4 gap-3">
              {TECH_STACK.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  title={tool.name}
                  className="group relative flex aspect-square flex-col items-center justify-center rounded-2xl border border-black/8 bg-white p-2 shadow-sm transition-colors hover:border-black/20 dark:border-white/10 dark:bg-[#11131A] dark:hover:border-white/25"
                >
                  <TechBrandIcon
                    id={tool.id}
                    className="h-7 w-7 transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="mt-1.5 max-w-full truncate text-[9px] font-medium text-neutral-500 dark:text-neutral-400">
                    {tool.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </Reveal3D>

          {/* Right Column: Two Tall Numbered Capability Cards with 3D Scroll Stage & Tilt */}
          <ScrollStage3D
            tiltAngle={10}
            offsetY={44}
            className="lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {UI_COPY.capabilities.cards.map((card, idx) => (
                <Tilt3DCard key={card.number} maxTilt={5}>
                  <div className="group flex h-full flex-col rounded-3xl border border-black/8 bg-white p-6 shadow-sm transition-all duration-300 hover:border-black/20 hover:shadow-xl dark:border-white/10 dark:bg-[#11131A] dark:hover:border-white/25">
                    {/* Card Header: Giant 01/02 + Kicker */}
                    <div className="flex items-start justify-between">
                      <span className="font-display text-4xl font-semibold tracking-tight text-neutral-300 transition-colors group-hover:text-neutral-400 dark:text-neutral-600 dark:group-hover:text-neutral-400">
                        {card.number}
                      </span>
                      <span className="text-right text-[10px] font-semibold tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                        {card.kicker[lang]}
                      </span>
                    </div>

                    {/* Centered Icon Badge */}
                    <div className="my-7 flex justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-black/10 bg-[#F4F6F8] text-[#111318] shadow-inner transition-transform duration-300 group-hover:scale-105 dark:border-white/15 dark:bg-[#1B1E28] dark:text-white">
                        {idx === 0 ? (
                          <div className="relative flex items-center justify-center">
                            <Code2 className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                            <Database className="absolute -right-2 -bottom-2 h-4 w-4 text-emerald-500" />
                          </div>
                        ) : (
                          <div className="relative flex items-center justify-center">
                            <FileSpreadsheet className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
                            <FolderKanban className="absolute -right-2 -bottom-2 h-4 w-4 text-violet-500" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-base font-bold text-[#111318] dark:text-white">
                      {card.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-[13px]">
                      {card.description[lang]}
                    </p>

                    {/* Skill Pill Tags */}
                    <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-black/10 bg-black/[0.03] px-2.5 py-1 text-[11px] font-medium text-neutral-700 transition-colors group-hover:border-black/15 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </ScrollStage3D>
        </div>
      </div>
    </section>
  );
}
