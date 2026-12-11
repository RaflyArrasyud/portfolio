"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Database, RotateCw } from "lucide-react";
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

  // 3D Hover tilt + subtle specular light reflection
  const hoverX = useMotionValue(0);
  const hoverY = useMotionValue(0);
  const smoothTiltX = useSpring(hoverY, { stiffness: 220, damping: 24 });
  const smoothTiltY = useSpring(hoverX, { stiffness: 220, damping: 24 });

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(25);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.18), transparent 58%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    hoverX.set((px - 0.5) * 16);
    hoverY.set((0.5 - py) * 14);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    hoverX.set(0);
    hoverY.set(0);
    glareX.set(50);
    glareY.set(25);
  };

  return (
    <div className="relative z-20 flex flex-col items-center justify-start pt-4 select-none">
      {/* Gentle Idle Pendulum Wrapper */}
      <motion.div
        animate={
          isDragging
            ? { rotate: 0 }
            : {
                rotate: [-1.1, 1.1, -1.1],
              }
        }
        transition={{
          duration: 6,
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
          <span
            className="pointer-events-none pb-4 text-[7px] font-bold tracking-[0.3em] text-white/35 uppercase"
            style={{ writingMode: "vertical-rl" }}
          >
            RAFLY ARRASYID
          </span>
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
            <div className="h-3.5 w-11 rounded-sm border border-neutral-400/50 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-500 shadow-md dark:from-neutral-600 dark:via-neutral-300 dark:to-neutral-600" />
            <div className="-mt-0.5 h-4 w-4 rounded-full border-2 border-neutral-400 bg-transparent shadow-inner dark:border-neutral-300" />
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
            className="relative -mt-2.5 h-[445px] w-[274px] sm:h-[490px] sm:w-[304px]"
          >
            {/* Flip Container */}
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full w-full"
            >
              {/* ================= FRONT OF ID CARD (Clean Editorial) ================= */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 flex flex-col overflow-hidden rounded-[24px] border border-black/12 bg-white p-4 shadow-[0_28px_70px_rgba(0,0,0,0.2)] dark:border-white/14 dark:bg-[#11141B] dark:shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
              >
                {/* Subtle Light Reflection */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0 z-30 rounded-[24px]"
                />

                {/* Lanyard Slot Punch Hole */}
                <div className="relative z-10 mx-auto mb-3 h-2 w-12 rounded-full border border-black/15 bg-[#E2E4E8] dark:border-white/15 dark:bg-[#090A0F]" />

                {/* Minimal Card Header */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111318] text-[10px] font-extrabold text-white dark:bg-white dark:text-[#090A0F]">
                      {PROFILE.initials}
                    </span>
                    <span className="text-[9.5px] font-bold tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                      UNIV. GUNADARMA
                    </span>
                  </div>
                  <span className="font-mono text-[9px] font-medium text-neutral-400 dark:text-neutral-500">
                    2026
                  </span>
                </div>

                {/* Uncluttered Portrait Frame (Exact 559x619 ratio, zero badges covering photo) */}
                <div className="relative z-10 mt-3 overflow-hidden rounded-2xl border border-black/10 bg-white dark:border-white/10">
                  <div className="aspect-[559/619] max-h-[255px] w-full overflow-hidden bg-white sm:max-h-[290px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PROFILE.lanyardPhotoUrl}
                      alt={PROFILE.name}
                      draggable={false}
                      className="h-full w-full object-contain object-bottom"
                    />
                  </div>
                </div>

                {/* Clean Typography Identity */}
                <div className="relative z-10 mt-3.5">
                  <h1 className="font-display text-lg font-bold tracking-tight text-[#111318] dark:text-white sm:text-xl">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-0.5 text-[11px] font-medium text-neutral-600 dark:text-neutral-400">
                    S1 Sistem Informasi · Web &amp; Data
                  </p>
                </div>

                {/* Clean Footer Bar */}
                <div className="relative z-10 mt-auto flex items-center justify-between border-t border-black/8 pt-2.5 dark:border-white/10">
                  <span className="font-mono text-[9px] tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
                    JKT · INDONESIA
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9.5px] font-medium text-neutral-500 dark:text-neutral-400">
                    <RotateCw className="h-3 w-3" />
                    {lang === "id" ? "Balik kartu" : "Flip card"}
                  </span>
                </div>
              </div>

              {/* ================= BACK OF ID CARD ================= */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[24px] border border-black/12 bg-[#11141B] p-5 text-white shadow-[0_28px_70px_rgba(0,0,0,0.3)] dark:border-white/14"
              >
                <div className="mx-auto h-2 w-12 rounded-full border border-white/15 bg-[#090A0F]" />

                <div className="-mx-5 mt-3 flex h-8 items-center justify-between border-y border-white/10 bg-[#0B0D13] px-5">
                  <span className="font-mono text-[9px] tracking-[0.2em] text-neutral-400">
                    RAFLY ARRASYID
                  </span>
                  <Database className="h-3.5 w-3.5 text-neutral-400" />
                </div>

                <div className="my-auto space-y-3.5 py-3 text-left">
                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-500">
                      {lang === "id" ? "AKTIVITAS SAAT INI" : "CURRENT ROLE"}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      LOKET23 — Lembaga Pengembangan UG
                    </p>
                    <p className="text-[10.5px] text-neutral-400">
                      {lang === "id"
                        ? "Rekap VA, Data Workshop & Admin Instagram"
                        : "VA Recaps, Workshop Data & Instagram Admin"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-500">
                      {lang === "id" ? "SERTIFIKASI" : "CERTIFICATION"}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-neutral-200">
                      BNSP — Office Administration
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-500">
                      {lang === "id" ? "STACK UTAMA" : "CORE STACK"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-neutral-300">
                      Laravel · React · MySQL · Oracle SQL · Excel
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.18em] text-neutral-500">
                      {lang === "id" ? "KONTAK" : "CONTACT"}
                    </p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-neutral-200">
                      {PROFILE.email}
                    </p>
                    <p className="font-mono text-[10.5px] text-neutral-400">
                      {PROFILE.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-mono text-[9px] text-neutral-400">
                    github.com/RaflyArrasyud
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9.5px] font-medium text-neutral-400">
                    <RotateCw className="h-3 w-3" />
                    {lang === "id" ? "Depan" : "Front"}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Subtle Hint */}
      <p className="mt-4 text-[10.5px] font-medium text-neutral-500 dark:text-neutral-500">
        {lang === "id"
          ? "Tarik lanyard atau klik kartu untuk membalik"
          : "Drag the lanyard or click card to flip"}
      </p>
    </div>
  );
}
