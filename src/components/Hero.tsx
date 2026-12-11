"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";
import LanyardCard from "./LanyardCard";

interface HeroProps {
  lang: Lang;
}

export default function Hero({ lang }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const marqueeSegment = `${PROFILE.name} \u00A0·\u00A0 ${PROFILE.name} \u00A0·\u00A0 `;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
  });

  // 3D depth parallax as user scrolls down out of Hero
  const cardY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 85]
  );
  const cardRotateX = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -12]
  );
  const cardScale = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.92]
  );
  const marqueeY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -70]
  );
  const marqueeOpacity = useTransform(
    smoothProgress,
    [0, 0.85],
    prefersReducedMotion ? [1, 1] : [1, 0.25]
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#E2E4E8] pt-20 pb-14 transition-colors duration-300 dark:bg-[#090A0F]"
    >
      {/* Subtle Studio Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(0,0,0,0.03),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_50%_48%,rgba(148,163,184,0.09),transparent_58%)]"
      />

      {/* Giant Outline Typography Marquee with Scroll Parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: marqueeY, opacity: marqueeOpacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 overflow-hidden will-change-transform"
      >
        <div className="animate-marquee flex items-center whitespace-nowrap">
          <span className="hero-outline-text text-[clamp(6rem,17vw,15rem)] font-bold leading-none tracking-tight">
            {marqueeSegment}
          </span>
          <span className="hero-outline-text text-[clamp(6rem,17vw,15rem)] font-bold leading-none tracking-tight">
            {marqueeSegment}
          </span>
        </div>
      </motion.div>

      {/* Interactive 3D Hanging Lanyard ID Card with Scroll-Linked 3D Tilt */}
      <div
        style={{ perspective: 1200 }}
        className="relative z-20 flex w-full items-center justify-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 125,
            damping: 16,
          }}
          style={{
            y: cardY,
            rotateX: cardRotateX,
            scale: cardScale,
            transformStyle: "preserve-3d",
          }}
          className="will-change-transform"
        >
          <LanyardCard lang={lang} />
        </motion.div>
      </div>

      {/* Smooth Bottom Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#F7F8FA] to-transparent dark:from-[#090A0F]"
      />

      {/* Minimal Bottom-Left Role Label (no pulsing AI dot) */}
      <div className="relative z-30 mt-3 px-4 text-center sm:absolute sm:bottom-7 sm:left-7 sm:mt-0 sm:px-0 sm:text-left">
        <span className="inline-flex items-center rounded-full border border-black/10 bg-white/75 px-3.5 py-1.5 text-[10px] font-medium tracking-wide text-neutral-700 backdrop-blur-md dark:border-white/10 dark:bg-[#111319]/80 dark:text-neutral-300 sm:text-[11px]">
          {UI_COPY.hero.roleBadge[lang]}
        </span>
      </div>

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
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
