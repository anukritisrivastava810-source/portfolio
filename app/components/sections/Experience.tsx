"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";
import { experiences } from "../../data/experience";

export default function Experience() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  return (
    <section
      id="experience"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      {/* Background glow */}
      <div className="absolute bottom-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-[#FF6766] to-transparent opacity-5 blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Section Label */}
          <span className="section-label">
            <Briefcase className="w-3.5 h-3.5" />
            My Journey
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Work & <span className="gradient-text">Leadership</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            Professional engagement, active open-source contribution, and leadership inside campus organizations.
          </p>
        </div>

        {/* Vertical Timeline Wrapper */}
        <div ref={containerRef} className="relative max-w-3xl mx-auto flex flex-col gap-10">
          {/* Central Animated Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-6 md:left-1/2 top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#ca2851] via-[#ff6766] to-[#ffb173] origin-top"
          />

          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? -50 : 50 }}
                transition={{ type: "spring", stiffness: 60, damping: 15, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row w-full ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                } pl-14 md:pl-0`}
              >
                {/* Timeline node marker */}
                <div
                  className="absolute left-[13px] md:left-1/2 top-4 -translate-x-[4px] md:-translate-x-1/2 w-3.5 h-3.5 rounded-full z-20 border-2 border-[#111]"
                  style={{
                    backgroundColor: exp.color,
                    boxShadow: `0 0 10px ${exp.color}`,
                  }}
                />

                {/* Card Container */}
                <div className={`w-full md:w-[45%] flex flex-col`}>
                  <div className="card p-6 md:p-8 rounded-3xl glass border border-white/5 hover:border-white/10 relative overflow-hidden transition-all duration-300">
                    {/* Glowing highlight indicator */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1"
                      style={{ backgroundColor: exp.color }}
                    />

                    {/* Timeline card details */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] text-mono font-semibold text-[#a0a0a0] tracking-wide">
                        {exp.period}
                      </span>
                      <span
                        className="px-2.5 py-0.5 rounded-md text-[9px] text-mono font-bold tracking-wider"
                        style={{
                          backgroundColor: `${exp.color}15`,
                          color: exp.color,
                          border: `1.5px solid ${exp.color}30`,
                        }}
                      >
                        {exp.type}
                      </span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                      {exp.organization}
                    </h3>
                    <h4 className="text-xs md:text-sm font-semibold text-[#ffe3b3] mb-4 text-mono leading-none">
                      {exp.role}
                    </h4>

                    <p className="text-xs text-[#a0a0a0] leading-relaxed mb-5 font-light">
                      {exp.description}
                    </p>

                    {/* Highlights bullets */}
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {exp.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[9px] text-[#a0a0a0] font-light text-mono"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
