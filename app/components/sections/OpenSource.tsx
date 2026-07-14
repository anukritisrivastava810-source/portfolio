"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { GitBranch, Star, Code2, GitFork, BookOpen, Layers } from "lucide-react";
import GlowCard from "../ui/GlowCard";

export default function OpenSource() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [animatedStats, setAnimatedStats] = useState({ commits: 0, prs: 0, repos: 0, stars: 0 });

  // Simulate counter animation
  useEffect(() => {
    if (!isInView) return;
    const duration = 2000; // 2 seconds
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const targetStats = { commits: 384, prs: 48, repos: 14, stars: 12 };

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setAnimatedStats({
        commits: Math.floor(targetStats.commits * progress),
        prs: Math.floor(targetStats.prs * progress),
        repos: Math.floor(targetStats.repos * progress),
        stars: Math.floor(targetStats.stars * progress),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [isInView]);

  // Generate mock heatmap cells (7 rows x 52 columns)
  const generateHeatmap = () => {
    const rows = 7;
    const cols = 48; // Fit better in responsive grids
    const cells = [];
    const colorLevels = [
      "bg-neutral-800/40",
      "bg-[#ca2851]/15",
      "bg-[#ca2851]/40",
      "bg-[#ca2851]/70",
      "bg-[#ca2851]",
    ];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Pseudo-random level weighted to create organic look
        const seed = Math.sin(r * 12.5 + c * 34.2) * 5;
        const level = Math.max(0, Math.floor(Math.abs(seed) % 5));
        cells.push({
          row: r,
          col: c,
          bg: colorLevels[level],
          opacity: 0.3 + level * 0.15,
        });
      }
    }
    return cells;
  };

  const heatmapCells = generateHeatmap();

  return (
    <section
      id="opensource"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      {/* Ambient background lighting */}
      <div className="absolute top-[40%] right-[5%] w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#FF6766]/5 to-transparent opacity-5 blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          {/* Section Label */}
          <span className="section-label">
            <GitBranch className="w-3.5 h-3.5" />
            Open Source
          </span>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            GitHub <span className="gradient-text">Activity</span>
          </h2>
          <p className="text-[#a0a0a0] text-sm md:text-base max-w-lg font-light leading-relaxed">
            Active participant in public code repositories, developer communities, and building libraries.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left panel: Contribution Matrix Map */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="card p-6 md:p-8 rounded-3xl glass border border-white/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-sm md:text-base font-bold text-white text-mono uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4.5 h-4.5 text-[#ca2851]" />
                    Contribution Heatmap
                  </h3>
                  <span className="text-[10px] text-mono text-[#a0a0a0]">
                    Username: anukritisrivastava810-source
                  </span>
                </div>

                {/* Heatmap Grid */}
                <div className="overflow-x-auto pb-4">
                  <div className="grid grid-flow-col grid-rows-7 gap-[3px] min-w-[650px] w-full">
                    {heatmapCells.map((cell, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 150,
                          damping: 15,
                          delay: (cell.col + cell.row) * 0.003,
                        }}
                        className={`w-[10px] h-[10px] rounded-[2px] transition-all duration-300 hover:scale-125 ${cell.bg}`}
                        style={{ opacity: cell.opacity }}
                        title={`${cell.row + cell.col * 7} contributions`}
                      />
                    ))}
                  </div>
                </div>

                {/* Heatmap Legend */}
                <div className="flex items-center justify-end gap-1.5 mt-2 text-[10px] text-[#a0a0a0] text-mono">
                  <span>Less</span>
                  <div className="w-[8px] h-[8px] rounded-[1.5px] bg-neutral-800/40" />
                  <div className="w-[8px] h-[8px] rounded-[1.5px] bg-[#ca2851]/15" />
                  <div className="w-[8px] h-[8px] rounded-[1.5px] bg-[#ca2851]/40" />
                  <div className="w-[8px] h-[8px] rounded-[1.5px] bg-[#ca2851]/70" />
                  <div className="w-[8px] h-[8px] rounded-[1.5px] bg-[#ca2851]" />
                  <span>More</span>
                </div>
              </div>
            </div>

            {/* Pinned Repositories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: "decision-support-system",
                  desc: "A weighted decision support system evaluating multiple opportunities objectively.",
                  lang: "React / Python",
                  color: "#3776AB",
                },
                {
                  name: "lights-out",
                  desc: "Faithful recreate of the classic board puzzle with optimal solver mod 2 engines.",
                  lang: "HTML / CSS / JS",
                  color: "#F7DF1E",
                },
              ].map((repo, idx) => (
                <GlowCard
                  key={idx}
                  glowColor="rgba(255, 103, 102, 0.08)"
                  enableTilt={true}
                  className="interactive p-5 rounded-2xl glass border border-white/5 hover:border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-sm font-bold text-white text-mono flex items-center gap-2 mb-2">
                      <Layers className="w-3.5 h-3.5 text-[#ca2851]" />
                      {repo.name}
                    </h4>
                    <p className="text-[11px] text-[#a0a0a0] font-light leading-relaxed mb-4">
                      {repo.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-mono text-[#ffe3b3]">
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: repo.color }}
                      />
                      {repo.lang}
                    </span>
                    <span className="flex items-center gap-0.5 text-[#a0a0a0]">
                      <Star className="w-3 h-3 text-[#ffb173]" /> 1
                    </span>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>

          {/* Right panel: Statistics & Language Distribution Charts */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Core Stats Card */}
            <div className="card p-6 md:p-8 rounded-3xl glass border border-white/5 flex flex-col gap-5">
              <h3 className="text-sm md:text-base font-bold text-white text-mono uppercase tracking-wider flex items-center gap-2">
                <GitFork className="w-4.5 h-4.5 text-[#ff6766]" />
                Developer Metrics
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Total Commits", val: animatedStats.commits, color: "#ca2851" },
                  { label: "Pull Requests", val: animatedStats.prs, color: "#ff6766" },
                  { label: "Repositories", val: animatedStats.repos, color: "#ffb173" },
                  { label: "Stars Earned", val: animatedStats.stars, color: "#ffe3b3" },
                ].map((stat, i) => (
                  <div key={i} className="p-3 bg-white/5 border border-white/5 rounded-xl text-center">
                    <p className="text-[10px] text-mono text-[#a0a0a0] uppercase mb-1">{stat.label}</p>
                    <p className="text-xl md:text-2xl font-black text-white" style={{ textShadow: `0 0 10px ${stat.color}40` }}>
                      {stat.val}+
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Language Distribution Card */}
            <div className="card p-6 md:p-8 rounded-3xl glass border border-white/5 flex flex-col gap-4">
              <h3 className="text-sm md:text-base font-bold text-white text-mono uppercase tracking-wider flex items-center gap-2">
                <Code2 className="w-4.5 h-4.5 text-[#ffb173]" />
                Top Languages
              </h3>

              <div className="flex flex-col gap-3">
                {[
                  { lang: "Python", pct: 40, color: "#3776AB" },
                  { lang: "JavaScript", pct: 30, color: "#F7DF1E" },
                  { lang: "Dart", pct: 20, color: "#00B4AB" },
                  { lang: "C++", pct: 10, color: "#00599C" },
                ].map((l, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex justify-between items-center text-mono text-[#a0a0a0] mb-1">
                      <span>{l.lang}</span>
                      <span>{l.pct}%</span>
                    </div>
                    {/* Progress Track */}
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${l.pct}%` } : { width: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: l.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
