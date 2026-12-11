"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Timeline", href: "#experience" },
  { label: "Selected Work", href: "#work" },
  { label: "Showreel", href: "#showreel" },
  { label: "Enquiry", href: "#enquiry" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={prefersReducedMotion ? { opacity: 1 } : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5"
    >
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 ${
          scrolled
            ? "border-white/15 bg-[#0A0A0A]/85 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl"
            : "border-white/10 bg-[#0A0A0A]/50 backdrop-blur-md"
        }`}
      >
        <a
          href="#experience"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amber/40 bg-amber/10 font-mono text-[11px] font-semibold tracking-tighter text-amber transition-colors group-hover:bg-amber group-hover:text-obsidian">
            RA
          </span>
          <span className="font-display tracking-tight">Raymund Arcilles</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-amber"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#enquiry"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 transition-all hover:border-amber/60 hover:bg-amber/15 hover:text-amber"
        >
          <span>Start Project</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </nav>
    </motion.header>
  );
}
