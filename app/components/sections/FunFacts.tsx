"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Terminal, Rocket, Lightbulb } from "lucide-react";
import GlowCard from "../ui/GlowCard";

export default function FunFacts() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const facts = [
    {
      text: "I love building products that solve real-world problems.",
      icon: <Terminal className="w-6 h-6 text-[#ca2851]" />,
      color: "rgba(202, 40, 81, 0.15)",
      rotate: "hover:rotate-2",
    },
    {
      text: "Currently exploring AI Agents and autonomous reasoning loops.",
      icon: <Rocket className="w-6 h-6 text-[#ff6766]" />,
      color: "rgba(255, 103, 102, 0.15)",
      rotate: "hover:-rotate-2",
    },
    {
      text: "Always learning something new and pushing web technology boundaries.",
      icon: <Lightbulb className="w-6 h-6 text-[#ffb173]" />,
      color: "rgba(255, 177, 115, 0.15)",
      rotate: "hover:rotate-1",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="funfacts"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Section Label */}
          <span className="section-label">
            <Sparkles className="w-3.5 h-3.5" />
            Curiosities
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Fun <span className="gradient-text">Facts</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            A small glimpse into what keeps me motivated, curious, and constantly pushing my limits.
          </p>
        </div>

        {/* Fun Facts Cards Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {facts.map((fact, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <GlowCard
                glowColor={fact.color}
                enableTilt={true}
                className={`interactive flex flex-col items-center justify-center p-8 text-center h-full min-h-[220px] rounded-3xl glass border border-white/5 hover:border-[#ca2851]/30 transition-all duration-300 ${fact.rotate}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-6 shadow-md">
                  {fact.icon}
                </div>
                <p className="text-sm md:text-base text-white/90 leading-relaxed font-light">
                  "{fact.text}"
                </p>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
