"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Award } from "lucide-react";
import { achievements } from "../../data/achievements";
import GlowCard from "../ui/GlowCard";

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <section
      id="achievements"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      {/* Background radial lighting */}
      <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#CA2851]/10 to-transparent opacity-5 blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Section Label */}
          <span className="section-label">
            <Trophy className="w-3.5 h-3.5" />
            Milestones
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Honors & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            Quantifiable academic scores, competition placements, and professional industry security recognition.
          </p>
        </div>

        {/* Achievements Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((ach) => (
            <motion.div key={ach.id} variants={itemVariants}>
              <GlowCard
                glowColor={`${ach.color}15`}
                enableTilt={true}
                className="interactive flex flex-col justify-between p-6 md:p-8 h-full min-h-[220px] rounded-3xl glass border border-white/5 hover:border-white/10 group transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl" style={{ textShadow: `0 0 10px ${ach.color}30` }}>
                      {ach.icon}
                    </span>
                    {ach.badge && (
                      <span
                        className="px-2.5 py-0.5 rounded-md text-[9px] text-mono font-bold tracking-wider"
                        style={{
                          backgroundColor: `${ach.color}15`,
                          color: ach.color,
                          border: `1.5px solid ${ach.color}30`,
                        }}
                      >
                        {ach.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2.5 group-hover:text-[#ffe3b3] transition-colors duration-300">
                    {ach.title}
                  </h3>
                  <p className="text-xs text-[#a0a0a0] leading-relaxed font-light mb-4">
                    {ach.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                  <span className="text-[10px] text-mono font-bold text-[#a0a0a0] uppercase">
                    {ach.organization}
                  </span>
                  <span className="text-[10px] text-mono font-bold text-[#ffe3b3]">{ach.year}</span>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
