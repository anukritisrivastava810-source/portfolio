"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Award } from "lucide-react";
import { certifications } from "../../data/achievements";
import GlowCard from "../ui/GlowCard";

export default function Certifications() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 85, damping: 15 },
    },
  };

  return (
    <section
      id="certifications"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Section Label */}
          <span className="section-label">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verification
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Licenses & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            Professional certifications proving core expertise in cybersecurity domains and development workflows.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.id} variants={itemVariants}>
              <GlowCard
                glowColor={`${cert.color}15`}
                enableTilt={true}
                className="interactive flex flex-col justify-between p-6 h-full min-h-[160px] rounded-3xl glass border border-white/5 hover:border-white/10 group transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl shrink-0">
                    {cert.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1 group-hover:text-[#ffe3b3] transition-colors duration-300">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-mono text-[#a0a0a0]">{cert.issuer}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 text-[10px] text-mono text-[#a0a0a0]">
                  <span>Issued Date</span>
                  <span className="text-[#ffe3b3]">{cert.date}</span>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
