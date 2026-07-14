"use client";

import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#111] border-t border-white/5 py-8 pb-32">
      <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm text-[#a0a0a0] font-light">
        {/* Left Side: Copyright */}
        <div className="flex items-center gap-1 text-center md:text-left">
          <span>&copy; {new Date().getFullYear()}</span>
          <span>&bull;</span>
          <span>Designed & Developed with</span>
          <Heart className="w-3.5 h-3.5 text-[#ca2851] fill-[#ca2851] animate-pulse" />
          <span>by</span>
          <span className="font-semibold text-white">Anukriti Srivastava</span>
        </div>

        {/* Right Side: Built Stack Credits */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] text-mono text-center md:text-right">
          <span>Built With:</span>
          {["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"].map(
            (tech, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[#ffe3b3]"
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>
    </footer>
  );
}
