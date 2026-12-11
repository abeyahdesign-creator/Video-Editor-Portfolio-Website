"use client";

import { useState } from "react";
import { Check, Copy, Instagram, Mail, Youtube } from "lucide-react";

function XBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: Youtube,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: Instagram,
  },
  {
    label: "X / Twitter",
    href: "https://x.com",
    icon: XBrandIcon,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "abeyahdesign@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-20 bg-obsidian px-6 pb-14 pt-16 sm:px-10 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.02] p-8 backdrop-blur-2xl sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber/10 blur-[110px]"
          />

          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber">
                  Booking &amp; Collaborations
                </span>
              </div>

              <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                Let&apos;s make something impossible.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                Motion Graphics · Video Editing · AI Film Direction for
                local and international productions.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:items-end">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 rounded-full border border-amber/50 bg-amber px-6 py-3.5 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-amber-glow hover:shadow-[0_0_32px_rgba(232,163,61,0.38)] active:scale-[0.99]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span className="font-mono text-xs uppercase tracking-[0.14em]">
                      Copied {email}
                    </span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    <span className="font-mono text-xs tracking-[0.06em]">
                      {email}
                    </span>
                    <Copy className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
                  </>
                )}
              </button>

              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber/50 hover:bg-amber/10 hover:text-amber"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Mono Line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-xs tracking-[0.08em] text-zinc-500">
            © 2026 Raymund — Directed with AI, cut by hand.
          </p>
          <a
            href="#experience"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 transition-colors hover:text-amber"
          >
            Back to 00:00:00:00 ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
