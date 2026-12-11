"use client";

import { ReactNode, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Top hairline scroll progress bar inspired by ANYRUN.id's ScrollProgress
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left bg-[#111318] dark:bg-white"
    />
  );
}

/**
 * 3D Perspective Scroll Stage:
 * As you scroll down, the block smoothly tilts upward out of 3D depth (rotateX + translateY + scale)
 * into sharp flat alignment, and glides subtly as it leaves.
 */
interface ScrollStage3DProps {
  children: ReactNode;
  className?: string;
  tiltAngle?: number;
  offsetY?: number;
}

export function ScrollStage3D({
  children,
  className = "",
  tiltAngle = 11,
  offsetY = 48,
}: ScrollStage3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.45,
  });

  const rotateX = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [tiltAngle, 0]
  );
  const y = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [offsetY, 0]
  );
  const scale = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.95, 1]
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.35, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.25, 0.85, 1]
  );

  return (
    <div ref={ref} style={{ perspective: 1200 }} className={className}>
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          opacity,
          transformStyle: "preserve-3d",
          transformOrigin: "center bottom",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax layer (matching ANYRUN.id ParallaxLayer)
 */
interface ParallaxDepthProps {
  children: ReactNode;
  distance?: number;
  className?: string;
}

export function ParallaxDepth({
  children,
  distance = 40,
  className = "",
}: ParallaxDepthProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [distance, -distance]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Interactive 3D Pointer Tilt Card (subtle tactile perspective without cheesy glow)
 */
interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 6,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawY, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawX, { stiffness: 220, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(px * maxTilt * 2);
    rawY.set(-py * maxTilt * 2);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`h-full will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Clean bi-directional Scroll Reveal matching ANYRUN.id's FadeIn (replays smoothly on scroll)
 */
interface Reveal3DProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal3D({
  children,
  delay = 0,
  y = 28,
  className = "",
}: Reveal3DProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        initial={{ opacity: 0, y, rotateX: 8, scale: 0.98 }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        viewport={{ once: false, amount: 0.18, margin: "-30px 0px -30px 0px" }}
        style={{ transformOrigin: "center bottom" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
