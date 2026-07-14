"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FolderGit2, ArrowUpRight, Github } from "lucide-react";
import { projects, Project } from "../../data/projects";
import GlowCard from "../ui/GlowCard";
import ProjectModal from "../projects/ProjectModal";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <section
      id="projects"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      {/* Background glow behind projects title */}
      <div className="absolute top-[30%] left-[5%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-[#CA2851] to-transparent opacity-[0.06] blur-[150px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Section Label */}
          <span className="section-label">
            <FolderGit2 className="w-3.5 h-3.5" />
            Portfolio Centerpiece
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            Click on any project card to open an immersive case study with architecture models, system designs, challenges, and lessons learned.
          </p>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={cardVariants} className="h-full">
              <GlowCard
                glowColor={`${project.color}20`}
                enableTilt={true}
                onClick={() => setSelectedProject(project)}
                className="interactive cursor-pointer flex flex-col justify-between p-6 md:p-8 h-full min-h-[360px] rounded-3xl glass border border-white/5 hover:border-white/15 group transition-all duration-300"
              >
                {/* Top Row: Year and Icon */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[10px] text-mono font-bold tracking-widest text-[#a0a0a0] uppercase border border-white/10 px-2 py-0.5 rounded-md">
                      {project.year}
                    </span>
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#ca2851] text-[#a0a0a0] hover:text-white border border-white/5 flex items-center justify-center transition-all duration-300"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-[#a0a0a0] group-hover:bg-[#ca2851] group-hover:text-white transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Title and Short Description */}
                  <h3 className="text-xl md:text-2xl font-extrabold text-white mb-3 group-hover:text-[#ffe3b3] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#a0a0a0] font-light leading-relaxed mb-8 truncate-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-white/5 text-[9px] font-semibold text-[#ffe3b3] text-mono tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Immersive Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
