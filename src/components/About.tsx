"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  BarChart3,
  Briefcase,
  Code2,
  Database,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { Lang, PROFILE, TRAIT_CARDS, UI_COPY } from "@/data/portfolio";
import {
  ParallaxDepth,
  Reveal3D,
  ScrollStage3D,
  Tilt3DCard,
} from "./Motion3D";

interface AboutProps {
  lang: Lang;
}

export default function About({ lang }: AboutProps) {
  const [deck, setDeck] = useState(TRAIT_CARDS);

  const cycleCard = () => {
    setDeck((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const renderCurrentlyIcon = (type: string) => {
    switch (type) {
      case "code":
        return <Code2 className="h-4 w-4 text-blue-500 dark:text-blue-400" />;
      case "database":
        return (
          <Database className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
        );
      default:
        return (
          <BarChart3 className="h-4 w-4 text-violet-500 dark:text-violet-400" />
        );
    }
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7F8FA] py-24 transition-colors duration-300 dark:bg-[#090A0F] sm:py-32"
    >
      {/* Parallax Background Wave Lines */}
      <ParallaxDepth
        distance={36}
        className="pointer-events-none absolute inset-0"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 700"
          fill="none"
          className="h-full w-full opacity-[0.06] dark:opacity-[0.07]"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 180 C 260 60, 560 320, 920 190 C 1180 95, 1340 240, 1540 160"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M-80 390 C 220 270, 540 500, 940 350 C 1220 245, 1360 400, 1540 320"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-80 580 C 310 470, 620 660, 1020 530 C 1270 450, 1390 570, 1540 510"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </ParallaxDepth>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6">
        {/* Eyebrow & Typing Headline with 3D Scroll Reveal */}
        <Reveal3D>
          <p className="text-[11px] font-semibold tracking-[0.24em] text-neutral-500 dark:text-neutral-400">
            {UI_COPY.about.eyebrow[lang]}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111318] dark:text-white sm:text-5xl">
            {UI_COPY.about.headline[lang]}
            <span className="typing-cursor" aria-hidden="true" />
          </h2>
        </Reveal3D>

        {/* Profile Identity + Bio Block entering on 3D Scroll Stage */}
        <ScrollStage3D tiltAngle={9} offsetY={40} className="mt-10">
          <div className="flex flex-col gap-7 md:flex-row md:items-start md:gap-9">
            {/* Circular Avatar */}
            <div className="shrink-0">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-black/10 bg-neutral-200 shadow-lg dark:border-white/15 dark:bg-neutral-800 sm:h-28 sm:w-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Identity, Stats & Bio */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold tracking-[0.08em] text-[#111318] dark:text-white">
                  {PROFILE.name}
                </h3>
                <BadgeCheck className="h-5 w-5 fill-blue-500 text-white dark:text-[#090A0F]" />
                <span className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-black/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-neutral-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location}
                </span>
              </div>

              {/* 3 Quick Stats */}
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 border-b border-black/10 pb-5 dark:border-white/10">
                {UI_COPY.about.stats.map((stat, idx) => (
                  <div key={idx}>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                      {stat.label[lang]}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#111318] dark:text-white sm:text-base">
                      {stat.value[lang]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bio Text */}
              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-[15px]">
                <p>{UI_COPY.about.bioParagraph1[lang]}</p>
                <p>{UI_COPY.about.bioParagraph2[lang]}</p>
              </div>

              {/* Inline Resume Link */}
              <p className="mt-5 text-sm text-neutral-600 dark:text-neutral-400">
                {UI_COPY.about.resumePrompt[lang]}{" "}
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#111318] underline decoration-black/30 underline-offset-4 transition-colors hover:text-blue-600 hover:decoration-blue-500 dark:text-white dark:decoration-white/40 dark:hover:text-blue-400"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {UI_COPY.about.resumeLink[lang]}
                </a>
              </p>
            </div>
          </div>
        </ScrollStage3D>

        {/* Experience & Education Row with 3D Tilt Cards */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {UI_COPY.about.timeline.map((item, idx) => (
            <Reveal3D key={idx} delay={idx * 0.08}>
              <Tilt3DCard maxTilt={5}>
                <div className="h-full rounded-2xl border border-black/8 bg-white/85 p-5 shadow-sm transition-colors hover:border-black/18 dark:border-white/10 dark:bg-[#111319]/90 dark:hover:border-white/22">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                      {item.period}
                    </span>
                    {idx === 1 ? (
                      <GraduationCap className="h-4 w-4 text-neutral-400" />
                    ) : (
                      <Briefcase className="h-4 w-4 text-neutral-400" />
                    )}
                  </div>
                  <h4 className="mt-2.5 text-sm font-bold text-[#111318] dark:text-white">
                    {item.role[lang]}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {item.org}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {item.desc[lang]}
                  </p>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          ))}
        </div>

        {/* Bottom Row: CURRENTLY (left) + Interactive Stacked Trait Cards (right) */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          <Reveal3D className="lg:col-span-7">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
              {UI_COPY.about.currentlyLabel[lang]}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {UI_COPY.about.currently.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-black/6 bg-white/75 p-3.5 dark:border-white/8 dark:bg-[#111319]/75"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/[0.04] dark:bg-white/[0.06]">
                    {renderCurrentlyIcon(item.icon)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111318] dark:text-white">
                      {item.label[lang]}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-neutral-600 dark:text-neutral-400">
                      {item.text[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal3D>

          {/* Right: Interactive Stacked Trait Deck */}
          <Reveal3D
            delay={0.1}
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
          >
            <div
              onClick={cycleCard}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  cycleCard();
                }
              }}
              aria-label="Cycle trait cards"
              className="relative h-44 w-full max-w-[265px] cursor-pointer select-none focus:outline-none sm:max-w-[300px]"
            >
              <AnimatePresence initial={false}>
                {deck.slice(0, 3).map((card, index) => {
                  const isTop = index === 0;
                  return (
                    <motion.div
                      key={card.id}
                      initial={{ scale: 0.9, y: 24, opacity: 0 }}
                      animate={{
                        scale: 1 - index * 0.06,
                        y: index * 10,
                        x: index * 8,
                        rotate: index === 0 ? -1.5 : index === 1 ? 2.5 : 5,
                        opacity: 1 - index * 0.22,
                        zIndex: 10 - index,
                      }}
                      exit={{ x: -120, opacity: 0, rotate: -12 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 22,
                      }}
                      className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 shadow-xl backdrop-blur-md ${
                        isTop
                          ? "border-black/15 bg-white dark:border-white/15 dark:bg-[#13161E]"
                          : "border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-[#0E1017]"
                      }`}
                    >
                      <div
                        className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${card.accent} opacity-75`}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="text-[10px] font-semibold tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                          {card.tag}
                        </span>
                        <Layers className="h-4 w-4 text-neutral-400" />
                      </div>
                      <div className="relative z-10">
                        <h4 className="font-display text-lg font-bold text-[#111318] dark:text-white">
                          {card.title[lang]}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                          {card.description[lang]}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
            <p className="mt-6 text-[11px] text-neutral-500 dark:text-neutral-400">
              {lang === "id"
                ? "Klik kartu untuk melihat kebiasaan kerja lainnya"
                : "Click card stack to see more work habits"}
            </p>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
