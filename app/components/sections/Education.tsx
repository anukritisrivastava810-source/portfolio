"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, BookOpen, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="education"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Section Label */}
          <span className="section-label">
            <GraduationCap className="w-3.5 h-3.5" />
            Academics
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            Academic pathways and core curriculum foundations supporting engineering processes.
          </p>
        </div>

        {/* Education Timeline Block */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="max-w-3xl mx-auto"
        >
          <div className="card p-6 md:p-10 rounded-3xl glass border border-white/5 relative overflow-hidden transition-all duration-300">
            {/* Glowing top line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#CA2851] via-[#FF6766] to-[#FFB173]" />

            {/* Institution Metadata */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/5">
              <div>
                <h3 className="text-xl md:text-2xl font-black text-white mb-1">
                  Thapar Institute of Engineering and Technology
                </h3>
                <p className="text-xs md:text-sm text-mono font-semibold text-[#ffe3b3] flex items-center gap-1.5">
                  Bachelor of Engineering — Computer Engineering
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-1.5 text-xs text-mono text-[#a0a0a0] shrink-0">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#ca2851]" />
                  Batch: 2021 – 2025
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#ff6766]" />
                  Patiala, Punjab, India
                </span>
              </div>
            </div>

            {/* Coursework Block */}
            <div>
              <h4 className="text-sm font-bold text-white text-mono uppercase tracking-wider flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-[#ffb173]" />
                Relevant Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "Data Structures & Algorithms",
                  "Object-Oriented Programming",
                  "Database Management Systems",
                  "Computer Networks",
                  "Operating Systems",
                  "Software Engineering",
                  "Artificial Intelligence",
                  "Cyber Security Operations",
                  "Design & Analysis of Algorithms",
                ].map((course, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-[11px] font-semibold text-[#a0a0a0] hover:text-white hover:border-[#ca2851]/30 transition-all duration-300 text-mono cursor-default"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
