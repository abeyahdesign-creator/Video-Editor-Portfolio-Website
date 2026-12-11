import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Showreel from "@/components/Showreel";
import EnquiryForm from "@/components/EnquiryForm";
import Contact from "@/components/Contact";
import { getSequenceFrameUrls } from "@/lib/sequence";

export default function Home() {
  const frameUrls = getSequenceFrameUrls();

  return (
    <main className="relative min-h-screen bg-obsidian text-zinc-100">
      {/* Subtle 35mm film-grain noise overlay across the whole site */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-50 opacity-55 mix-blend-overlay"
      />

      <Navbar />

      {/* 500vh Sticky Canvas Sequence + Parallax Overlay + Timecode HUD */}
      <ScrollyCanvas frameUrls={frameUrls} />

      {/* 2x2 Glassmorphic Selected Work Grid */}
      <Projects />

      {/* Full-width Showreel CTA + Fullscreen Modal */}
      <Showreel />

      {/* Modern Production Enquiry Form */}
      <EnquiryForm />

      {/* Contact & Director Footer */}
      <Contact />
    </main>
  );
}
