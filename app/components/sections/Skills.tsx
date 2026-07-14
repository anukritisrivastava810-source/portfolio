"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Cpu } from "lucide-react";
import { skillCategories } from "../../data/skills";
import GlowCard from "../ui/GlowCard";

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].title);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="skills"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-[#CA2851] to-transparent opacity-5 blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-12">
          {/* Section Label */}
          <span className="section-label">
            <Cpu className="w-3.5 h-3.5" />
            Skills & Stack
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Technical <span className="gradient-text">Proficiencies</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            Highly versatile developer toolkit across diverse architectures, coding frameworks, backend servers, and development workflows.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map((category) => (
            <button
              key={category.title}
              onClick={() => setActiveCategory(category.title)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                activeCategory === category.title
                  ? "bg-[#ca2851] text-white shadow-lg shadow-[#ca2851]/20"
                  : "bg-[#1b1b1b] text-[#a0a0a0] border border-[rgba(255,255,255,0.06)] hover:bg-[#222] hover:text-white"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Active Skills Category Grid */}
        <motion.div
          key={activeCategory}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {skillCategories
            .find((c) => c.title === activeCategory)
            ?.skills.map((skill, idx) => (
              <motion.div key={skill.name} variants={itemVariants}>
                <GlowCard
                  glowColor={`${skill.color}15`}
                  enableTilt={true}
                  className="interactive flex flex-col items-center justify-center p-6 text-center h-full min-h-[120px] rounded-2xl glass border border-white/5 hover:border-white/10 group cursor-default"
                >
                  <div
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                    style={{ textShadow: `0 0 15px ${skill.color}50` }}
                  >
                    {skill.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-white text-mono leading-none">
                    {skill.name}
                  </h3>
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      backgroundColor: skill.color,
                      boxShadow: `0 0 8px ${skill.color}`,
                    }}
                  />
                </GlowCard>
              </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
}
