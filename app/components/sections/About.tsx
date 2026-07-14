"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="about"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[#FF6766] to-[#CA2851] opacity-5 blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto flex flex-col items-center text-center"
        >
          {/* Section Label */}
          <span className="section-label">
            <Sparkles className="w-3.5 h-3.5" />
            About Me
          </span>

          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-8"
          >
            Pioneering solutions at the intersection of <span className="gradient-text">code and intelligence</span>.
          </motion.h2>

          {/* Core Paragraph */}
          <motion.p
            variants={itemVariants}
            className="text-[#a0a0a0] text-lg md:text-xl leading-relaxed font-light mb-12"
          >
            I am a Computer Engineering student at Thapar Institute of Engineering and Technology. My engineering focus is driven by creating robust, high-performance web applications and security infrastructure. Rather than consuming tech, I active-build, specializing in Full Stack Development, cybersecurity operations, and deploying custom AI models to address complex challenges. I aim to write highly reliable, maintainable code that scales seamlessly.
          </motion.p>

          {/* Interests Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
          >
            {[
              { title: "Full Stack", desc: "React & FastAPI architectures", color: "#CA2851" },
              { title: "AI Engineering", desc: "Language models & agents", color: "#FF6766" },
              { title: "Cybersecurity", desc: "Threat prevention & CTFs", color: "#FFB173" },
              { title: "Open Source", desc: "Global repository contributor", color: "#FFE3B3" },
            ].map((interest, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl glass border border-white/5 hover:border-white/10 transition-all duration-300 group flex flex-col items-center justify-center text-center text-mono"
              >
                <div
                  className="w-2.5 h-2.5 rounded-full mb-3 shadow-lg"
                  style={{
                    backgroundColor: interest.color,
                    boxShadow: `0 0 12px ${interest.color}`,
                  }}
                />
                <h4 className="text-sm font-semibold text-white mb-1">{interest.title}</h4>
                <p className="text-[10px] text-[#a0a0a0] font-light leading-snug">{interest.desc}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
