"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Film, Play, X } from "lucide-react";
import { SHOWREEL_DRIVE } from "@/data/projects";

export default function Showreel() {
  const prefersReducedMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setMagneticOffset({
      x: relX * 0.22,
      y: relY * 0.28,
    });
  };

  const handleMouseLeave = () => {
    setMagneticOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="showreel"
      className="relative z-20 w-full overflow-hidden border-y border-white/[0.08] bg-[#0D0D10] px-6 py-28 sm:px-10 sm:py-36"
    >
      {/* Subtle amber radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,163,61,0.13)_0%,transparent_65%)]"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1">
          <Film className="h-3.5 w-3.5 text-amber" />
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-300">
            Director&apos;s Demo Reel · 2026
          </span>
        </div>

        <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
          Ten years in the suite. Zero compromises on screen.
        </h2>

        <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
          Watch Raymund Arcilles&apos; curated showreel spanning motion graphics,
          AI-directed films, and high-impact commercial editing.
        </p>

        {/* Magnetic Amber CTA */}
        <div className="mt-10">
          <motion.button
            ref={buttonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={
              prefersReducedMotion
                ? undefined
                : { x: magneticOffset.x, y: magneticOffset.y }
            }
            transition={{ type: "spring", stiffness: 280, damping: 20, mass: 0.3 }}
            className="group relative inline-flex items-center gap-3.5 rounded-full bg-amber px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian shadow-[0_0_40px_rgba(232,163,61,0.35)] transition-shadow duration-300 hover:bg-amber-glow hover:shadow-[0_0_60px_rgba(232,163,61,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-10 sm:py-5 sm:text-base"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-obsidian/15 transition-transform duration-300 group-hover:scale-110">
              <Play className="h-4 w-4 fill-obsidian text-obsidian" />
            </span>
            <span className="font-mono">Watch the Showreel</span>
          </motion.button>
        </div>
      </div>

      {/* Fullscreen Showreel Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Raymund Arcilles Showreel Player"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber">
                  RAYMUND ARCILLES — DEMO REEL
                </span>

                <div className="flex items-center gap-2">
                  <a
                    href={SHOWREEL_DRIVE.shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-amber/50 hover:text-amber"
                  >
                    <span>Open Drive</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close showreel modal"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-amber/50 hover:text-white"
                  >
                    <span>ESC</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_30px_100px_rgba(0,0,0,0.95)]">
                <iframe
                  src={SHOWREEL_DRIVE.previewUrl}
                  title="Raymund Arcilles Demo Reel"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
