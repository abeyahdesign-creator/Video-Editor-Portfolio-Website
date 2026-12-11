"use client";

import {
  motion,
  MotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  const prefersReducedMotion = useReducedMotion();

  // Section 1: 0% scroll — Center
  const sec1Opacity = useTransform(scrollYProgress, [0, 0.13, 0.22], [1, 1, 0]);
  const sec1Y = useTransform(scrollYProgress, [0, 0.22], [0, -72]);

  // Section 2: 30% scroll — Left aligned
  const sec2Opacity = useTransform(
    scrollYProgress,
    [0.2, 0.28, 0.4, 0.49],
    [0, 1, 1, 0]
  );
  const sec2Y = useTransform(scrollYProgress, [0.2, 0.34, 0.49], [56, 0, -56]);

  // Section 3: 60% scroll — Right aligned
  const sec3Opacity = useTransform(
    scrollYProgress,
    [0.5, 0.58, 0.72, 0.81],
    [0, 1, 1, 0]
  );
  const sec3Y = useTransform(scrollYProgress, [0.5, 0.65, 0.81], [56, 0, -56]);

  // Section 4: 85% scroll — Center prompt
  const sec4Opacity = useTransform(
    scrollYProgress,
    [0.8, 0.86, 0.94, 0.99],
    [0, 1, 1, 0]
  );
  const sec4Y = useTransform(scrollYProgress, [0.8, 0.9, 0.99], [28, 0, -24]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Section 1 (0% scroll): Center */}
      <motion.div
        style={{
          opacity: sec1Opacity,
          y: prefersReducedMotion ? 0 : sec1Y,
        }}
        className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-24 text-center sm:pb-28"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-300">
            Timeline Sequence · 01
          </span>
        </div>

        <h1 className="font-display max-w-4xl text-5xl font-semibold tracking-tight text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.95)] sm:text-7xl md:text-8xl">
          Raymund
        </h1>

        <p className="font-mono mt-3 text-xs uppercase tracking-[0.2em] text-amber drop-shadow-[0_6px_20px_rgba(0,0,0,0.95)] sm:text-sm sm:tracking-[0.26em]">
          Motion Graphics <span className="text-zinc-500">|</span> Video Editor{" "}
          <span className="text-zinc-500">|</span> AI Film Director
        </p>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
          Scrub down to play timeline
        </p>
      </motion.div>

      {/* Section 2 (30% scroll): Left aligned */}
      <motion.div
        style={{
          opacity: sec2Opacity,
          y: prefersReducedMotion ? 0 : sec2Y,
        }}
        className="absolute inset-0 flex items-center justify-start px-6 sm:px-14 md:px-24"
      >
        <div className="max-w-xl rounded-2xl border border-white/12 bg-black/60 p-6 backdrop-blur-xl sm:p-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-amber" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber">
              01 / 10+ Years Craft
            </span>
          </div>
          <h2 className="font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
            Experience built cut by cut.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            With over 10+ years of professional experience handling diverse
            projects for local and international clients. Proven ability to
            deliver high-quality video content, meet deadlines, and maintain
            excellent client satisfaction through creativity, technical
            expertise, and attention to detail.
          </p>
        </div>
      </motion.div>

      {/* Section 3 (60% scroll): Right aligned */}
      <motion.div
        style={{
          opacity: sec3Opacity,
          y: prefersReducedMotion ? 0 : sec3Y,
        }}
        className="absolute inset-0 flex items-center justify-end px-6 sm:px-14 md:px-24"
      >
        <div className="max-w-xl rounded-2xl border border-white/12 bg-black/60 p-6 text-left backdrop-blur-xl sm:p-8 sm:text-right">
          <div className="mb-3 flex items-center gap-3 sm:justify-end">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber">
              02 / AI Film Direction
            </span>
            <span className="h-px w-8 bg-amber" />
          </div>
          <h2 className="font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
            Where cinema meets intelligence.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            An AI Film Director and creative visual storyteller specializing in
            cinematic AI-generated films, compelling storytelling, and
            high-quality visual production. Combining over 10 years of video
            editing experience with cutting-edge AI tools to transform creative
            ideas into immersive, realistic, and visually stunning cinematic
            experiences.
          </p>
        </div>
      </motion.div>

      {/* Section 4 (85% scroll): Center small cue with subtle pulse */}
      <motion.div
        style={{
          opacity: sec4Opacity,
          y: prefersReducedMotion ? 0 : sec4Y,
        }}
        className="absolute inset-x-0 bottom-20 flex flex-col items-center justify-center px-6 text-center sm:bottom-24"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.65, 1, 0.65], y: [0, 4, 0] }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-black/60 px-4 py-2 backdrop-blur-md"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-200">
            Scroll to see the work
          </span>
          <ArrowDown className="h-3.5 w-3.5 text-amber" />
        </motion.div>
      </motion.div>
    </div>
  );
}
