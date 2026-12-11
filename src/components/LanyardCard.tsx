"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { BadgeCheck, Database, RotateCw, Sparkles } from "lucide-react";
import { Lang, PROFILE } from "@/data/portfolio";

interface LanyardCardProps {
  lang: Lang;
}

export default function LanyardCard({ lang }: LanyardCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Drag physics values
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Smooth spring-backed drag position for natural pendulum sway
  const springX = useSpring(dragX, { stiffness: 170, damping: 14, mass: 0.9 });
  const springY = useSpring(dragY, { stiffness: 170, damping: 14, mass: 0.9 });

  // Swing angle derived from horizontal pull
  const swingRotate = useTransform(springX, [-220, 0, 220], [18, 0, -18]);
  const strapRotate = useTransform(springX, [-220, 0, 220], [14, 0, -14]);
  const strapScaleY = useTransform(springY, [-60, 0, 180], [0.85, 1, 1.38]);

  // 3D Hover tilt + Holographic glare coordinates
  const hoverX = useMotionValue(0);
  const hoverY = useMotionValue(0);
  const smoothTiltX = useSpring(hoverY, { stiffness: 220, damping: 22 });
  const smoothTiltY = useSpring(hoverX, { stiffness: 220, damping: 22 });

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), rgba(59,130,246,0.12) 32%, transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    hoverX.set((px - 0.5) * 18);
    hoverY.set((0.5 - py) * 16);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    hoverX.set(0);
    hoverY.set(0);
    glareX.set(50);
    glareY.set(30);
  };

  return (
    <div className="relative z-20 flex flex-col items-center justify-start pt-4 select-none">
      {/* Gentle Idle Pendulum Wrapper */}
      <motion.div
        animate={
          isDragging
            ? { rotate: 0 }
            : {
                rotate: [-1.4, 1.4, -1.4],
              }
        }
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "top center" }}
        className="flex flex-col items-center"
      >
        {/* Woven Lanyard Ribbon Descending from Top */}
        <motion.div
          style={{
            rotate: strapRotate,
            scaleY: strapScaleY,
            transformOrigin: "top center",
          }}
          className="relative -mt-12 flex h-24 w-8 flex-col items-center justify-end overflow-hidden rounded-b-sm border-x border-black/15 bg-gradient-to-b from-[#161922] via-[#1E222E] to-[#13161E] shadow-lg dark:border-white/15 sm:-mt-20 sm:h-40 sm:w-10"
        >
          {/* Woven strap vertical text */}
          <span
            className="pointer-events-none pb-4 text-[7px] font-bold tracking-[0.3em] text-white/35 uppercase"
            style={{ writingMode: "vertical-rl" }}
          >
            RAFLY ARRASYID · ID
          </span>
          {/* Center stitch highlight */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] -translate-x-1/2 bg-white/10" />
        </motion.div>

        {/* Draggable Card Assembly */}
        <motion.div
          drag
          dragConstraints={{ top: -15, bottom: 90, left: -160, right: 160 }}
          dragElastic={0.45}
          dragSnapToOrigin
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          style={{
            x: dragX,
            y: dragY,
            rotate: swingRotate,
            perspective: 1100,
          }}
          whileTap={{ cursor: "grabbing" }}
          className="relative -mt-1 flex cursor-grab flex-col items-center"
        >
          {/* Metallic Clasp & Swivel Hook */}
          <div className="relative z-20 flex flex-col items-center">
            {/* Upper metal crimp */}
            <div className="h-3.5 w-11 rounded-sm border border-neutral-400/50 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-500 shadow-md dark:from-neutral-600 dark:via-neutral-300 dark:to-neutral-600" />
            {/* Swivel ring */}
            <div className="-mt-0.5 h-4 w-4 rounded-full border-2 border-neutral-400 bg-transparent shadow-inner dark:border-neutral-300" />
            {/* Clip tongue entering card slot */}
            <div className="-mt-1.5 h-5 w-3 rounded-b-full border border-neutral-400/70 bg-gradient-to-b from-neutral-200 via-neutral-300 to-neutral-500 shadow-sm dark:from-neutral-300 dark:to-neutral-600" />
          </div>

          {/* 3D Interactive ID Card */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => {
              if (!isDragging) setIsFlipped((prev) => !prev);
            }}
            style={{
              rotateX: smoothTiltX,
              rotateY: smoothTiltY,
              transformStyle: "preserve-3d",
            }}
            className="relative -mt-2.5 h-[468px] w-[278px] sm:h-[518px] sm:w-[308px]"
          >
            {/* Flip Container */}
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 210, damping: 22 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full w-full"
            >
              {/* ================= FRONT OF ID CARD ================= */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[26px] border border-black/12 bg-white/95 p-4 shadow-[0_28px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl dark:border-white/15 dark:bg-[#11141C]/95 dark:shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
              >
                {/* Dynamic Holographic Glare Overlay */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0 z-30 rounded-[26px]"
                />

                {/* Subtle Dot Grid Texture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "radial-gradient(currentColor 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                />

                {/* Lanyard Slot Punch Hole */}
                <div className="relative z-10 mx-auto mb-3 h-2.5 w-14 rounded-full border border-black/15 bg-[#E2E4E8] shadow-inner dark:border-white/15 dark:bg-[#090A0F]" />

                {/* Card Top Header */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111318] text-[10px] font-extrabold text-white dark:bg-white dark:text-[#090A0F]">
                      {PROFILE.initials}
                    </span>
                    <div>
                      <p className="text-[8.5px] font-bold tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                        PORTFOLIO PASS
                      </p>
                      <p className="text-[9px] font-semibold text-[#111318] dark:text-neutral-200">
                        UNIV. GUNADARMA
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[8.5px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    ACTIVE
                  </span>
                </div>

                {/* Portrait Frame — Exact 559x619 Ratio Matching Requested Crop */}
                <div className="relative z-10 mt-2.5 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-inner dark:border-white/10 sm:mt-3">
                  <div className="aspect-[559/619] max-h-[254px] w-full overflow-hidden bg-white sm:max-h-[288px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PROFILE.lanyardPhotoUrl}
                      alt={PROFILE.name}
                      draggable={false}
                      className="h-full w-full object-contain object-bottom"
                    />
                  </div>
                  {/* Floating verified chip */}
                  <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full border border-white/25 bg-black/75 px-2.5 py-0.5 text-[9px] font-semibold text-white backdrop-blur-md">
                    <BadgeCheck className="h-3 w-3 text-blue-400" />
                    <span>S1 Sistem Informasi</span>
                  </div>
                </div>

                {/* Identity & Role */}
                <div className="relative z-10 mt-3.5">
                  <h1 className="font-display text-lg font-extrabold tracking-tight text-[#111318] dark:text-white sm:text-xl">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-0.5 text-[11px] font-medium text-neutral-600 dark:text-neutral-400">
                    Web Developer · Database · Data Analyst
                  </p>

                  {/* Mini Skill Chips */}
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {["Laravel", "MySQL", "Oracle SQL", "PHP", "Excel", "Next.js"].map(
                      (skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-black/8 bg-black/[0.03] px-2 py-0.5 text-[9.5px] font-semibold text-neutral-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-neutral-300"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Bottom Barcode & Serial */}
                <div className="relative z-10 mt-auto flex items-end justify-between border-t border-black/8 pt-2.5 dark:border-white/10">
                  <div>
                    <p className="font-mono text-[8.5px] tracking-[0.16em] text-neutral-400">
                      ID · UG-SI-2026
                    </p>
                    {/* Minimal CSS Barcode */}
                    <div className="mt-1 flex h-3.5 items-stretch gap-[2px] opacity-65">
                      {[2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2].map(
                        (w, idx) => (
                          <span
                            key={idx}
                            style={{ width: `${w}px` }}
                            className="bg-[#111318] dark:bg-white"
                          />
                        )
                      )}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-neutral-500 dark:text-neutral-400">
                    <RotateCw className="h-3 w-3" />
                    {lang === "id" ? "Klik balik" : "Click to flip"}
                  </span>
                </div>
              </div>

              {/* ================= BACK OF ID CARD ================= */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[26px] border border-black/12 bg-[#11141C] p-5 text-white shadow-[0_28px_70px_rgba(0,0,0,0.3)] dark:border-white/15"
              >
                {/* Slot hole */}
                <div className="mx-auto h-2.5 w-14 rounded-full border border-white/15 bg-[#090A0F]" />

                {/* Magnetic Stripe */}
                <div className="-mx-5 mt-3 h-9 bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-950 border-y border-white/10 flex items-center justify-between px-5">
                  <span className="font-mono text-[9px] tracking-[0.22em] text-neutral-400">
                    VERIFIED CREDENTIALS
                  </span>
                  <Database className="h-3.5 w-3.5 text-blue-400" />
                </div>

                {/* Details */}
                <div className="my-auto space-y-3 py-3 text-left">
                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-400">
                      {lang === "id" ? "PERAN SAAT INI" : "CURRENT ROLE"}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-white">
                      LOKET23 — Lembaga Pengembangan UG
                    </p>
                    <p className="text-[10.5px] text-neutral-400">
                      {lang === "id"
                        ? "Rekap VA, Data Workshop & Admin Media Sosial"
                        : "VA Recaps, Workshop Data & Social Admin"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-400">
                      {lang === "id" ? "SERTIFIKASI" : "CERTIFICATION"}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-emerald-400">
                      BNSP — Office Administration
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-400">
                      {lang === "id" ? "KONTAK" : "CONTACT"}
                    </p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-neutral-200">
                      {PROFILE.email}
                    </p>
                    <p className="font-mono text-[10.5px] text-neutral-400">
                      {PROFILE.phone} · Jakarta Barat
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-blue-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    {lang === "id" ? "Siap Berkolaborasi" : "Open to Work"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-neutral-400">
                    <RotateCw className="h-3 w-3" />
                    {lang === "id" ? "Balik" : "Flip"}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Subtle Interactive Hint below Lanyard */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3.5 py-1 text-[10.5px] font-medium text-neutral-600 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-400"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
        {lang === "id"
          ? "Geser (drag) lanyard atau klik kartu untuk membalik"
          : "Drag the lanyard card or click to flip"}
      </motion.p>
    </div>
  );
}
