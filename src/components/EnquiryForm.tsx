"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Copy, Mail, Send } from "lucide-react";

const PROJECT_TYPES = [
  "AI Film / Series",
  "Video Editing",
  "Motion Graphics",
  "Music Video / Commercial",
  "YouTube / Retainer",
];

const BUDGET_RANGES = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $8,000",
  "$8,000+ / Retainer",
];

const TARGET_EMAIL = "abeyahdesign@gmail.com";

export default function EnquiryForm() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [timeline, setTimeline] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const formattedSubject = `[Project Enquiry] ${projectType} — ${name || "New Client"}`;
  const formattedBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Scope: ${projectType}`,
    `Budget: ${budget}`,
    `Target Timeline: ${timeline || "Flexible"}`,
    "",
    "Project Brief:",
    brief,
  ].join("\n");

  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="relative z-20 bg-obsidian px-6 pt-24 sm:px-10 sm:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.025] p-6 backdrop-blur-2xl sm:p-10 lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber/10 blur-[120px]"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Intro Column */}
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber">
                  Project Intake · Cut Sheet
                </span>
              </div>

              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Send a production brief.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Share your vision, delivery window, and format. Whether you need
                an AI-directed short film, motion graphics package, or a crisp
                long-form edit, let&apos;s map out the timeline.
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-white/[0.08] bg-black/35 p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Direct Dispatch
                </div>
                <a
                  href={`mailto:${TARGET_EMAIL}`}
                  className="inline-flex items-center gap-2 font-mono text-sm text-zinc-200 transition-colors hover:text-amber"
                >
                  <Mail className="h-4 w-4 text-amber" />
                  <span>{TARGET_EMAIL}</span>
                </a>
                <p className="text-xs text-zinc-500">
                  Typical turnaround on initial treatment &amp; schedule: within
                  24 hours.
                </p>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col justify-between rounded-2xl border border-amber/30 bg-amber/[0.05] p-6 sm:p-8">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-amber">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Brief Ready</span>
                    </div>
                    <h3 className="font-display mt-4 text-2xl font-semibold text-white">
                      Your mail client should open with this brief.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      If your browser didn&apos;t launch an email app
                      automatically, you can copy the formatted brief below or
                      open it directly.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-amber-glow"
                    >
                      <span>Open Email App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-amber/50 hover:text-amber"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copiedBrief ? "Copied!" : "Copy Brief"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 underline-offset-4 hover:text-white hover:underline"
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Your Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Reyes"
                        className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-amber/70 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@studio.com"
                        className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-amber/70 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Project Type Selector Pills */}
                  <div>
                    <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                      Project Scope
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => {
                        const active = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                              active
                                ? "border-amber bg-amber/15 text-amber"
                                : "border-white/10 bg-black/35 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-budget"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="enquiry-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#0d0d10] px-4 py-3 text-sm text-white transition-colors focus:border-amber/70 focus:outline-none"
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-timeline"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Target Delivery
                      </label>
                      <input
                        id="enquiry-timeline"
                        type="text"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        placeholder="e.g. 2 weeks / Q1 Launch"
                        className="w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-amber/70 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-brief"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                    >
                      Project Brief *
                    </label>
                    <textarea
                      id="enquiry-brief"
                      required
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Describe the story, style references, runtime, or links to footage..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-amber/70 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[11px] text-zinc-500">
                      Direct to {TARGET_EMAIL}
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 rounded-full bg-amber px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-all hover:bg-amber-glow hover:shadow-[0_0_30px_rgba(232,163,61,0.38)] active:scale-[0.99]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Enquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
