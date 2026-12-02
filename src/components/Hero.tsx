"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";
import LanyardCard from "./LanyardCard";

interface HeroProps {
  lang: Lang;
}

export default function Hero({ lang }: HeroProps) {
  const marqueeSegment = `${PROFILE.name} \u00A0·\u00A0 ${PROFILE.name} \u00A0·\u00A0 `;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#E2E4E8] pt-20 pb-14 transition-colors duration-300 dark:bg-[#090A0F]"
    >
      {/* Subtle Studio Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(59,130,246,0.08),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_50%_50%,rgba(59,130,246,0.14),transparent_58%)]"
      />

      {/* Giant Outline Typography Marquee Behind the Hanging Lanyard Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 overflow-hidden"
      >
        <div className="animate-marquee flex items-center whitespace-nowrap">
          <span className="hero-outline-text text-[clamp(6rem,17vw,15rem)] font-bold leading-none tracking-tight">
            {marqueeSegment}
          </span>
          <span className="hero-outline-text text-[clamp(6rem,17vw,15rem)] font-bold leading-none tracking-tight">
            {marqueeSegment}
          </span>
        </div>
      </div>

      {/* Interactive 3D Hanging Lanyard ID Card */}
      <motion.div
        initial={{ opacity: 0, y: -45 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 14,
          duration: 0.9,
        }}
        className="relative z-20 flex w-full items-center justify-center px-4"
      >
        <LanyardCard lang={lang} />
      </motion.div>

      {/* Smooth Bottom Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#F7F8FA] to-transparent dark:from-[#090A0F]"
      />

      {/* Mobile-friendly Role Pill below Lanyard */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-30 mt-3 px-4 text-center sm:absolute sm:bottom-6 sm:left-7 sm:mt-0 sm:px-0 sm:text-left"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold tracking-wide text-neutral-700 shadow-sm backdrop-blur-md dark:border-white/12 dark:bg-[#111319]/80 dark:text-neutral-200 sm:text-[11px]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
          {UI_COPY.hero.roleBadge[lang]}
        </span>
      </motion.div>

      {/* Bottom-Right Vertical Scroll Cue */}
      <a
        href="#about"
        className="absolute right-4 bottom-8 z-30 hidden flex-col items-center gap-2 text-neutral-500 transition-colors hover:text-[#111318] dark:text-neutral-400 dark:hover:text-white sm:right-7 sm:flex"
      >
        <span
          className="text-[10px] font-semibold tracking-[0.26em]"
          style={{ writingMode: "vertical-rl" }}
        >
          {UI_COPY.hero.scrollDown[lang]}
        </span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
