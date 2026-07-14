"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText, Mail, Github, Linkedin, Terminal, Cpu, Shield } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#111] pt-24 pb-16 md:py-0"
    >
      {/* Dynamic Animated Mesh Gradients in the background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-tr from-[#CA2851] to-transparent opacity-20 blur-[120px] mix-blend-screen animate-[floatSlow_12s_infinite]" />
        <div className="absolute bottom-[20%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-bl from-[#FF6766]/30 to-transparent opacity-15 blur-[160px] mix-blend-screen animate-[floatSlow_18s_infinite]" style={{ animationDelay: "-3s" }} />
      </div>

      <div className="section-container relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Status Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1b1b1b] border border-[rgba(255,255,255,0.06)] shadow-inner text-xs font-medium tracking-wide mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[#ffe3b3]">Open to Internships</span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="mb-4">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[0.95] text-white">
              Anukriti <br />
              <span className="gradient-text">Srivastava</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.h2
            variants={itemVariants}
            className="text-xl md:text-2xl font-medium text-[#ffe3b3] mb-4 text-mono"
          >
            Computer Engineering Student
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-[#a0a0a0] text-base md:text-lg max-w-lg mb-8 leading-relaxed font-light"
          >
            Building impactful products through code. Architecting highly interactive, responsive, and secure web solutions combining software development, AI models, and interface aesthetics.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 items-center mb-8"
          >
            <MagneticButton>
              <a href="#projects" className="btn-primary">
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </MagneticButton>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={itemVariants} className="flex gap-4 items-center">
            {[
              { icon: <Github className="w-5 h-5" />, href: "https://github.com/anukritisrivastava810-source" },
              { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/anukriti-srivastava-ab343237a/" },
              { icon: <Mail className="w-5 h-5" />, href: "mailto:asrivastava1_be25@thapar.edu" },
              {
                icon: (
                  <span className="text-xs font-black font-mono tracking-tighter">LC</span>
                ),
                href: "https://leetcode.com/u/anukritisrivastava/",
              },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.06)] bg-[#1b1b1b] text-[#a0a0a0] hover:text-[#ca2851] hover:border-[#ca2851]/40 transition-all duration-300 shadow-md"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side Illustration */}
        <div className="lg:col-span-5 relative w-full h-[320px] md:h-[450px] flex items-center justify-center pointer-events-none lg:pointer-events-auto">
          {/* Main Glowing Hologram Sphere */}
          <div className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-[#CA2851] via-[#FF6766] to-[#FFB173] opacity-35 blur-[30px] animate-[pulse-glow_4s_infinite_alternate]" />
          
          <div className="absolute w-40 h-40 md:w-56 md:h-56 rounded-full border border-dashed border-[#FF6766]/30 animate-[rotate-slow_20s_linear_infinite]" />
          <div className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full border border-solid border-[#CA2851]/10 animate-[rotate-slow_35s_linear_infinite_reverse]" />

          {/* Floating UI Code Snippet Cards */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: [0, -12, 0], opacity: 1 }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-4 left-6 p-4 rounded-2xl glass border border-white/10 shadow-xl max-w-[200px] pointer-events-auto interactive"
          >
            <div className="flex items-center gap-2 mb-2">
              <Terminal className="w-3.5 h-3.5 text-[#FFB173]" />
              <span className="text-[10px] text-mono text-[#a0a0a0]">App.tsx</span>
            </div>
            <p className="text-[9px] text-mono text-white/80 leading-relaxed">
              const App = () =&gt; &#123; <br />
              &nbsp;&nbsp;return &lt;Portfolio /&gt;; <br />
              &#125;;
            </p>
          </motion.div>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: [0, 15, 0], opacity: 1 }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-6 right-6 p-4 rounded-2xl glass border border-white/10 shadow-xl max-w-[220px] pointer-events-auto interactive"
          >
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-3.5 h-3.5 text-[#CA2851]" />
              <span className="text-[10px] text-mono text-[#a0a0a0]">AI Engine</span>
            </div>
            <p className="text-[9px] text-mono text-white/80 leading-relaxed">
              import &#123; agent &#125; from "ai";<br />
              agent.initialize(&#123; state &#125;);
            </p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [1, 1.05, 1], opacity: 1 }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1.5 }}
            className="absolute top-1/2 -left-8 md:-left-12 -translate-y-1/2 p-3 rounded-2xl glass border border-white/10 shadow-xl flex items-center gap-3 pointer-events-auto interactive"
          >
            <div className="w-8 h-8 rounded-lg bg-[#ca2851]/10 flex items-center justify-center text-[#ca2851]">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-white leading-none">Security Ops</p>
              <p className="text-[9px] text-mono text-[#a0a0a0]">OWASP TIET</p>
            </div>
          </motion.div>

          {/* Glowing central orb */}
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full bg-[#1b1b1b] border border-white/20 shadow-2xl flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#CA2851]/20 via-transparent to-[#FFB173]/20" />
            <span className="text-3xl animate-pulse">✨</span>
          </div>
        </div>
      </div>
    </section>
  );
}
