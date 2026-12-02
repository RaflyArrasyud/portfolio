"use client";

import { motion } from "framer-motion";
import { Code2, Database, FileSpreadsheet, FolderKanban } from "lucide-react";
import { Lang, UI_COPY } from "@/data/portfolio";

interface CapabilitiesProps {
  lang: Lang;
}

interface TechIconItem {
  name: string;
  short: string;
  color: string;
  bg: string;
}

const TECH_STACK_ICONS: TechIconItem[] = [
  { name: "MySQL", short: "SQL", color: "#00758F", bg: "rgba(0,117,143,0.14)" },
  { name: "Oracle SQL", short: "ORA", color: "#F80000", bg: "rgba(248,0,0,0.13)" },
  { name: "PHP", short: "PHP", color: "#777BB4", bg: "rgba(119,123,180,0.16)" },
  { name: "Next.js", short: "NX", color: "#E5E7EB", bg: "rgba(148,163,184,0.16)" },
  { name: "TypeScript", short: "TS", color: "#3178C6", bg: "rgba(49,120,198,0.16)" },
  { name: "HTML5", short: "H5", color: "#E34F26", bg: "rgba(227,79,38,0.15)" },
  { name: "CSS3 / Tailwind", short: "TW", color: "#06B6D4", bg: "rgba(6,182,212,0.15)" },
  { name: "JavaScript", short: "JS", color: "#F7DF1E", bg: "rgba(247,223,30,0.14)" },
  { name: "Microsoft Excel", short: "XLS", color: "#217346", bg: "rgba(33,115,70,0.16)" },
  { name: "Word & PPT", short: "DOC", color: "#2B579A", bg: "rgba(43,87,154,0.16)" },
  { name: "Google Workspace", short: "GWS", color: "#4285F4", bg: "rgba(66,133,244,0.15)" },
  { name: "Git & GitHub", short: "GIT", color: "#F05032", bg: "rgba(240,80,50,0.15)" },
];

export default function Capabilities({ lang }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden border-t border-black/5 bg-[#F2F4F7] py-24 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#090A0F] sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Heading + Tech Stack Icon Grid (matching screenshot 3) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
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

            {/* 4-Column Rounded Tech Icon Grid */}
            <div className="mt-8 grid grid-cols-4 gap-3">
              {TECH_STACK_ICONS.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                  whileHover={{ y: -4, scale: 1.04 }}
                  title={tool.name}
                  className="group relative flex aspect-square flex-col items-center justify-center rounded-2xl border border-black/8 bg-white p-2 shadow-sm transition-colors hover:border-black/20 dark:border-white/10 dark:bg-[#11131A] dark:hover:border-white/25"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-xs font-extrabold tracking-tight"
                    style={{
                      backgroundColor: tool.bg,
                      color:
                        tool.short === "NX" ? undefined : tool.color,
                    }}
                  >
                    <span
                      className={
                        tool.short === "NX"
                          ? "text-[#111318] dark:text-white"
                          : ""
                      }
                    >
                      {tool.short}
                    </span>
                  </div>
                  <span className="mt-1.5 max-w-full truncate text-[9px] font-medium text-neutral-500 dark:text-neutral-400">
                    {tool.name.split(" ")[0]}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Two Tall Numbered Capability Cards (01 & 02) */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {UI_COPY.capabilities.cards.map((card, idx) => (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="group flex flex-col rounded-3xl border border-black/8 bg-white p-6 shadow-sm transition-all duration-300 hover:border-black/20 hover:shadow-xl dark:border-white/10 dark:bg-[#11131A] dark:hover:border-white/25"
              >
                {/* Card Header: Giant 01/02 + Kicker */}
                <div className="flex items-start justify-between">
                  <span className="font-display text-4xl font-semibold tracking-tight text-neutral-300 transition-colors group-hover:text-neutral-400 dark:text-neutral-600 dark:group-hover:text-neutral-400">
                    {card.number}
                  </span>
                  <span className="text-right text-[10px] font-semibold tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                    {card.kicker[lang]}
                  </span>
                </div>

                {/* Centered Icon Badge (matching screenshot 3) */}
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
