"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Overlay from "./Overlay";
import TimecodeHUD from "./TimecodeHUD";

interface ScrollyCanvasProps {
  frameUrls: string[];
}

const FALLBACK_FRAME_COUNT = 89;

/**
 * Fallback procedural cinema stage used only when `/public/sequence/` has no files yet.
 */
function drawProceduralFrame(
  ctx: CanvasRenderingContext2D,
  cw: number,
  ch: number,
  progress: number
) {
  ctx.fillStyle = "#0A0A0A";
  ctx.fillRect(0, 0, cw, ch);

  // Traveling warm amber volumetric light sweep across the frame
  const amberX = cw * (0.22 + progress * 0.56);
  const amberY = ch * (0.52 - Math.sin(progress * Math.PI) * 0.14);
  const amberGrad = ctx.createRadialGradient(
    amberX,
    amberY,
    0,
    amberX,
    amberY,
    Math.max(cw, ch) * 0.45
  );
  amberGrad.addColorStop(0, "rgba(232, 163, 61, 0.24)");
  amberGrad.addColorStop(0.45, "rgba(180, 95, 28, 0.08)");
  amberGrad.addColorStop(1, "rgba(10, 10, 10, 0)");
  ctx.fillStyle = amberGrad;
  ctx.fillRect(0, 0, cw, ch);

  // Counter-moving cool blue rim haze
  const blueX = cw * (0.8 - progress * 0.52);
  const blueY = ch * 0.46;
  const blueGrad = ctx.createRadialGradient(
    blueX,
    blueY,
    0,
    blueX,
    blueY,
    Math.max(cw, ch) * 0.4
  );
  blueGrad.addColorStop(0, "rgba(38, 86, 175, 0.16)");
  blueGrad.addColorStop(1, "rgba(10, 10, 10, 0)");
  ctx.fillStyle = blueGrad;
  ctx.fillRect(0, 0, cw, ch);

  // Subtle anamorphic horizon streak
  ctx.strokeStyle = "rgba(232, 163, 61, 0.18)";
  ctx.lineWidth = Math.max(1, ch * 0.0015);
  ctx.beginPath();
  ctx.moveTo(cw * 0.12, ch * 0.5);
  ctx.lineTo(cw * 0.88, ch * 0.5);
  ctx.stroke();

  // Camera viewfinder crosshairs
  const cx = cw / 2;
  const cy = ch / 2;
  const arm = Math.min(cw, ch) * 0.02;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - arm, cy);
  ctx.lineTo(cx + arm, cy);
  ctx.moveTo(cx, cy - arm);
  ctx.lineTo(cx, cy + arm);
  ctx.stroke();
}

export default function ScrollyCanvas({ frameUrls }: ScrollyCanvasProps) {
  const hasSequenceAssets = frameUrls.length > 0;
  const totalFrames = useMemo(
    () => (hasSequenceAssets ? frameUrls.length : FALLBACK_FRAME_COUNT),
    [hasSequenceAssets, frameUrls.length]
  );
  const staticReducedFrame = Math.floor(totalFrames / 2);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(!hasSequenceAssets);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring behaves like a fluid editing shuttle wheel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 36,
    mass: 0.22,
  });

  // 2.39:1 cinema letterbox bars that ease in during the scroll sequence
  const letterboxScaleY = useTransform(
    scrollYProgress,
    [0, 0.14, 0.85, 1],
    [0, 1, 1, 0.35]
  );

  // Manual object-fit: cover math on HTML5 Canvas
  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const cw = canvas.width;
      const ch = canvas.height;

      if (!hasSequenceAssets) {
        const progress = totalFrames > 1 ? frameIndex / (totalFrames - 1) : 0;
        drawProceduralFrame(ctx, cw, ch, progress);
        return;
      }

      let img = imagesRef.current[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const prev = imagesRef.current[frameIndex - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = imagesRef.current[frameIndex + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) {
        const progress = totalFrames > 1 ? frameIndex / (totalFrames - 1) : 0;
        drawProceduralFrame(ctx, cw, ch, progress);
        return;
      }

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const drawWidth = iw * scale;
      const drawHeight = ih * scale;
      const offsetX = (cw - drawWidth) / 2;
      const offsetY = (ch - drawHeight) / 2;

      ctx.fillStyle = "#0A0A0A";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    },
    [hasSequenceAssets, totalFrames]
  );

  // Sync canvas dimensions with devicePixelRatio for sharp mobile/desktop rendering
  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetWidth = Math.max(1, Math.round(rect.width * dpr));
    const targetHeight = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    drawFrame(
      prefersReducedMotion ? staticReducedFrame : currentFrameRef.current
    );
  }, [drawFrame, prefersReducedMotion, staticReducedFrame]);

  // Preload all sequence frames in useEffect to prevent flicker/white flashes
  useEffect(() => {
    if (!hasSequenceAssets) {
      setIsReady(true);
      syncCanvasSize();
      return;
    }

    let isMounted = true;
    let completed = 0;
    imagesRef.current = Array(frameUrls.length).fill(null);
    setLoadedCount(0);
    setIsReady(false);

    frameUrls.forEach((src, i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;

      const handleFinish = (ok: boolean) => {
        if (!isMounted) return;
        if (ok) {
          imagesRef.current[i] = img;
        }
        completed += 1;
        setLoadedCount(completed);

        if (i === 0 || (prefersReducedMotion && i === staticReducedFrame)) {
          syncCanvasSize();
        }

        if (completed >= frameUrls.length) {
          syncCanvasSize();
          setIsReady(true);
        }
      };

      img.onload = () => handleFinish(true);
      img.onerror = () => handleFinish(false);
    });

    return () => {
      isMounted = false;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [
    frameUrls,
    hasSequenceAssets,
    prefersReducedMotion,
    staticReducedFrame,
    syncCanvasSize,
  ]);

  // Handle viewport resize cleanly
  useEffect(() => {
    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);
    return () => window.removeEventListener("resize", syncCanvasSize);
  }, [syncCanvasSize]);

  // Map scroll progress to frame index via requestAnimationFrame
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReducedMotion) return;

    const clamped = Math.min(1, Math.max(0, latest));
    const nextIndex = Math.min(
      totalFrames - 1,
      Math.max(0, Math.round(clamped * (totalFrames - 1)))
    );

    if (nextIndex === currentFrameRef.current) return;
    currentFrameRef.current = nextIndex;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      drawFrame(nextIndex);
    });
  });

  const preloadPercent = hasSequenceAssets
    ? Math.min(100, Math.round((loadedCount / totalFrames) * 100))
    : 100;

  return (
    <>
      <section
        id="experience"
        ref={containerRef}
        aria-label="Interactive Timeline Sequence"
        className="relative h-[500vh] w-full bg-obsidian"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-obsidian">
          <canvas
            ref={canvasRef}
            aria-label="Raymund Arcilles portrait sequence scrubbed on scroll"
            className="block h-full w-full"
          />

          {/* Edge vignette & bottom gradient for seamless blending with #0A0A0A */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(10,10,10,0.8)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-obsidian"
          />

          {/* 2.39:1 Cinema Letterbox Bars */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 0.5 : letterboxScaleY,
            }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-9 origin-top bg-[#050506]/95 sm:h-12"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 0.5 : letterboxScaleY,
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-9 origin-bottom bg-[#050506]/95 sm:h-12"
          />

          {/* Parallax Story Overlay (z-10) */}
          <Overlay scrollYProgress={scrollYProgress} />

          {/* Render-Progress Preloader */}
          <AnimatePresence>
            {!isReady && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-obsidian px-6"
              >
                <div className="w-full max-w-xs space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em]">
                    <span className="flex items-center gap-2 text-zinc-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
                      RENDERING…
                    </span>
                    <span className="tabular-nums text-amber">
                      {preloadPercent}%
                    </span>
                  </div>

                  <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-amber transition-all duration-150 ease-out"
                      style={{ width: `${preloadPercent}%` }}
                    />
                  </div>

                  <div className="flex justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                    <span>TIMELINE CACHE</span>
                    <span>
                      {loadedCount}/{totalFrames} FRAMES
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <TimecodeHUD
        scrollYProgress={scrollYProgress}
        scrubProgress={smoothProgress}
        totalFrames={totalFrames}
        fps={24}
        isReady={isReady}
      />
    </>
  );
}
