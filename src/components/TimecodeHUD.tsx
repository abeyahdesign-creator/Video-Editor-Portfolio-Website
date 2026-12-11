"use client";

import { useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";

interface TimecodeHUDProps {
  scrollYProgress: MotionValue<number>;
  scrubProgress: MotionValue<number>;
  totalFrames: number;
  fps?: number;
  isReady: boolean;
}

function formatTimecode(frameIndexZeroBased: number, fps: number): string {
  const safeFrame = Math.max(0, frameIndexZeroBased);
  const totalSeconds = Math.floor(safeFrame / fps);
  const frames = safeFrame % fps;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds, frames]
    .map((unit) => String(unit).padStart(2, "0"))
    .join(":");
}

export default function TimecodeHUD({
  scrollYProgress,
  scrubProgress,
  totalFrames,
  fps = 24,
  isReady,
}: TimecodeHUDProps) {
  const prefersReducedMotion = useReducedMotion();
  const [frameNumber, setFrameNumber] = useState(1);

  useMotionValueEvent(scrubProgress, "change", (latest) => {
    if (prefersReducedMotion) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.min(
      totalFrames - 1,
      Math.max(0, Math.round(clamped * (totalFrames - 1)))
    );
    setFrameNumber(idx + 1);
  });

  // Fade out smoothly once user scrolls past the 500vh timeline section
  const hudOpacity = useTransform(
    scrollYProgress,
    [0, 0.93, 0.99, 1],
    [1, 1, 0, 0]
  );

  const timecode = formatTimecode(frameNumber - 1, fps);

  return (
    <motion.aside
      aria-label="Timeline Timecode HUD"
      style={{ opacity: isReady ? hudOpacity : 0 }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 transition-opacity duration-300"
    >
      {/* Corner Timecode & Frame Counter */}
      <div className="mx-auto flex max-w-7xl items-end justify-between px-4 pb-4 sm:px-8 sm:pb-5">
        <div className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-[#0A0A0A]/80 px-3 py-1.5 backdrop-blur-md">
          <span className="flex items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-rec ${
                prefersReducedMotion ? "" : "animate-pulse"
              }`}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              TC
            </span>
          </span>

          <span className="font-mono text-xs font-medium tabular-nums tracking-[0.12em] text-amber">
            {timecode}
          </span>

          <span className="h-3 w-px bg-white/15" />

          <span className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-zinc-300">
            FRM{" "}
            <strong className="font-semibold text-white">
              {String(frameNumber).padStart(2, "0")}
            </strong>
            <span className="text-zinc-500">
              /{String(totalFrames).padStart(2, "0")}
            </span>
          </span>
        </div>

        <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-[#0A0A0A]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-zinc-400 backdrop-blur-md sm:inline-flex">
          <span>24.00 FPS</span>
          <span className="text-zinc-600">·</span>
          <span className="text-zinc-300">2.39:1</span>
        </div>
      </div>

      {/* Bottom Edge Playhead Scrub Bar */}
      <div className="relative h-[3px] w-full bg-white/[0.08]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.18)_0px,rgba(255,255,255,0.18)_1px,transparent_1px,transparent_40px)] opacity-40"
        />
        <motion.div
          className="relative h-full origin-left bg-gradient-to-r from-amber/70 via-amber to-[#FFD184]"
          style={{ scaleX: prefersReducedMotion ? 0 : scrubProgress }}
        />
      </div>
    </motion.aside>
  );
}
