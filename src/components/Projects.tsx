"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Play, X } from "lucide-react";
import { PROJECTS, Project } from "@/data/projects";

function ProjectCard({
  project,
  index,
  onWatch,
}: {
  project: Project;
  index: number;
  onWatch: (project: Project) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current && videoAvailable && !prefersReducedMotion) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // Fallback smoothly to thumbnail zoom if preview clip is not present
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onWatch(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onWatch(project);
        }
      }}
      aria-label={`Watch ${project.title}`}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] p-4 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-amber/40 hover:bg-white/[0.04] hover:shadow-[0_20px_50px_-15px_rgba(232,163,61,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber sm:p-5"
    >
      {/* Subtle amber border aura on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(600px_circle_at_50%_0%,rgba(232,163,61,0.1),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* 16:9 Thumbnail / Hover Looping Clip */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#08080a]">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover transition-transform duration-700 ease-out ${
            prefersReducedMotion ? "" : "group-hover:scale-105"
          }`}
        />

        {/* Muted looping preview clip on hover */}
        {videoAvailable && !prefersReducedMotion && (
          <video
            ref={videoRef}
            src={project.previewClip}
            muted
            loop
            playsInline
            preload="none"
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoAvailable(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              isHovered && videoLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Top badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          <span className="rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300 backdrop-blur-md">
            {project.category}
          </span>
          <span className="rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] tabular-nums tracking-[0.16em] text-amber backdrop-blur-md">
            {project.year}
          </span>
        </div>

        {/* Center Watch CTA on hover */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber/60 bg-black/80 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white shadow-[0_0_25px_rgba(232,163,61,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
            <Play className="h-3.5 w-3.5 fill-amber text-amber" />
            Watch
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative mt-4 flex flex-1 flex-col justify-between px-0.5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
            {project.role}
          </p>
          <h3 className="font-display mt-1.5 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-amber-glow sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.logline}
          </p>
        </div>

        {/* Tools Mono Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-3.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="work"
      className="relative z-20 bg-obsidian px-6 py-24 sm:px-10 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-16 h-px max-w-6xl bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-px w-6 bg-amber" />
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber">
                Reel Archive · 01–04
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Selected Work
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            AI-directed films, sci-fi world-building, high-retention narrative
            edits, and music video cuts crafted across a decade in the suite.
          </p>
        </div>

        {/* 2 columns desktop, 1 column mobile */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onWatch={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* Screening Modal with Embedded Google Drive Player */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e11] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.9)] sm:p-7"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber">
                    {activeProject.category} · {activeProject.year}
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-semibold text-white sm:text-3xl">
                    {activeProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeProject.driveShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-amber/50 hover:text-amber"
                  >
                    <span>Open Drive</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    aria-label="Close screening modal"
                    onClick={() => setActiveProject(null)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-amber/50 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                <iframe
                  src={`https://drive.google.com/file/d/${activeProject.driveFileId}/preview`}
                  title={activeProject.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="max-w-xl text-sm text-zinc-300">
                  {activeProject.logline}
                </p>
                <span className="shrink-0 font-mono text-xs text-zinc-400">
                  {activeProject.role}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
