"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Code2, AlertCircle, CheckCircle2, Award, Lightbulb, Map, Terminal } from "lucide-react";
import { Project } from "../../data/projects";
import { useEffect } from "react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-0 md:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0c0c0ced]/95 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative z-10 w-full h-full md:h-[90vh] md:max-w-5xl glass-strong border border-white/10 md:rounded-3xl shadow-2xl overflow-y-auto"
        >
          {/* Hero Banner Grid */}
          <div
            className="relative h-64 md:h-80 w-full flex items-end p-6 md:p-10 overflow-hidden"
            style={{
              background: `linear-gradient(to bottom, rgba(27,27,27,0.4) 0%, #1b1b1b 100%), radial-gradient(circle at 80% 20%, ${project.color}35, transparent 60%)`,
            }}
          >
            {/* Animated particles inside hero banner */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
              <div className="absolute top-[20%] right-[15%] w-32 h-32 rounded-full bg-white/5 border border-dashed border-white/10 animate-[rotate-slow_15s_linear_infinite]" />
              <div className="absolute bottom-[10%] left-[20%] w-48 h-48 rounded-full bg-white/5 border border-solid border-white/5 animate-[rotate-slow_25s_linear_infinite_reverse]" />
            </div>

            {/* Floating back button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-[#111] hover:bg-[#ca2851] text-[#a0a0a0] hover:text-white border border-white/10 transition-colors duration-300 pointer-events-auto"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#ffe3b3] border border-[#ffe3b3]/30 px-2.5 py-1 rounded-full">
                  {project.year}
                </span>
                <span
                  className="text-[10px] uppercase font-bold tracking-widest text-white px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: project.color }}
                >
                  {project.status}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-2 leading-none">
                {project.title}
              </h1>
              <p className="text-sm md:text-base text-[#a0a0a0] font-light text-mono">
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Modal Grid Content */}
          <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#111]">
            {/* Left Side: Overview & Description */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {/* Overview */}
              <div>
                <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#ca2851]" />
                  Overview
                </h2>
                <p className="text-[#a0a0a0] text-sm md:text-base font-light leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl glass border border-white/5">
                  <h3 className="text-base font-bold text-white mb-2.5 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#ff6766]" />
                    Problem Statement
                  </h3>
                  <p className="text-xs text-[#a0a0a0] font-light leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl glass border border-white/5">
                  <h3 className="text-base font-bold text-white mb-2.5 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    Proposed Solution
                  </h3>
                  <p className="text-xs text-[#a0a0a0] font-light leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#ffb173]" />
                  Key Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#a0a0a0] font-light">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#ca2851] shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges & Solutions */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Map className="w-5 h-5 text-[#ffe3b3]" />
                  Technical Challenges
                </h2>
                <div className="flex flex-col gap-3">
                  {project.challenges.map((challenge, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-[#a0a0a0] font-light leading-relaxed">
                      {challenge}
                    </div>
                  ))}
                </div>
              </div>

              {/* Lessons Learned */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#ffe3b3]" />
                  Lessons Learned
                </h2>
                <div className="flex flex-col gap-2.5">
                  {project.lessons.map((lesson, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#a0a0a0] font-light">
                      <span className="text-[#ca2851]">✓</span>
                      <span>{lesson}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Sticky Sidebar: Meta, Tech, Architecture */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* CTAs */}
              <div className="flex flex-col gap-3 p-5 rounded-2xl glass border border-white/5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-full flex items-center justify-center gap-2.5 text-sm font-semibold text-white bg-white/5 hover:bg-[#ca2851] border border-white/10 hover:border-transparent transition-all duration-300 text-center"
                  >
                    <Github className="w-4 h-4" />
                    GitHub Source Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-full flex items-center justify-center gap-2.5 text-sm font-semibold text-white bg-[#ca2851] hover:bg-[#d42e5a] transition-all duration-300 text-center shadow-lg shadow-[#ca2851]/15"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Application
                  </a>
                )}
              </div>

              {/* Technologies Card */}
              <div className="p-5 rounded-2xl glass border border-white/5">
                <h3 className="text-sm font-bold text-white mb-4 text-mono uppercase tracking-wider flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#ca2851]" />
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-[11px] font-semibold text-[#ffe3b3] text-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architecture Card */}
              <div className="p-5 rounded-2xl glass border border-white/5">
                <h3 className="text-sm font-bold text-white mb-3.5 text-mono uppercase tracking-wider flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#ffb173]" />
                  System Architecture
                </h3>
                <p className="text-[11px] text-[#a0a0a0] font-light leading-relaxed text-mono">
                  {project.architecture}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
