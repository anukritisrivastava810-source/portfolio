"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, ArrowUpRight, Github, Linkedin, FileText, Send } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="contact"
      className="section-padding relative w-full overflow-hidden bg-[#111]"
    >
      {/* Background cinematic mesh glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] h-[400px] rounded-full bg-gradient-to-t from-[#CA2851]/10 via-[#FF6766]/5 to-transparent opacity-8 blur-[130px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div ref={ref} className="max-w-4xl mx-auto">
          {/* Header Typography */}
          <div className="flex flex-col items-center text-center mb-16">
            <span className="section-label">
              <Mail className="w-3.5 h-3.5" />
              Get In Touch
            </span>

            <motion.h2
              initial={{ y: 50, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
              transition={{ type: "spring", stiffness: 60, damping: 15 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 text-display leading-none"
            >
              Let's Build <br />
              <span className="gradient-text">Something Together.</span>
            </motion.h2>

            <p className="text-[#a0a0a0] text-sm md:text-base max-w-md font-light leading-relaxed">
              Have an opportunity, project idea, or just want to connect? Reach out via email, phone, or any social platform.
            </p>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Contact Information Cards */}
            <div className="flex flex-col gap-4">
              <a
                href="mailto:asrivastava1_be25@thapar.edu"
                className="p-6 rounded-3xl glass border border-white/5 hover:border-[#ca2851]/30 flex items-center justify-between group transition-all duration-300 interactive"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-[#ca2851] group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-mono text-[#a0a0a0] uppercase mb-0.5">Email Address</p>
                    <p className="text-sm font-semibold text-white">asrivastava1_be25@thapar.edu</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#a0a0a0] group-hover:text-white transition-colors duration-300" />
              </a>

              <a
                href="tel:9897804917"
                className="p-6 rounded-3xl glass border border-white/5 hover:border-[#ff6766]/30 flex items-center justify-between group transition-all duration-300 interactive"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-[#ff6766] group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-mono text-[#a0a0a0] uppercase mb-0.5">Phone Call</p>
                    <p className="text-sm font-semibold text-white">+91 9897804917</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#a0a0a0] group-hover:text-white transition-colors duration-300" />
              </a>
            </div>

            {/* Social & Resume Cards */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://github.com/anukritisrivastava810-source"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-3xl glass border border-white/5 hover:border-[#ffb173]/30 flex flex-col justify-between group transition-all duration-300 interactive"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-[#a0a0a0] group-hover:text-white transition-colors duration-300">
                  <Github className="w-5 h-5" />
                </div>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-xs font-semibold text-white">GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#a0a0a0] group-hover:text-white transition-colors duration-300" />
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/anukriti-srivastava-ab343237a/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-3xl glass border border-white/5 hover:border-[#ffe3b3]/30 flex flex-col justify-between group transition-all duration-300 interactive"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-[#a0a0a0] group-hover:text-white transition-colors duration-300">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="flex items-center justify-between mt-6">
                  <span className="text-xs font-semibold text-white">LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#a0a0a0] group-hover:text-white transition-colors duration-300" />
                </div>
              </a>

              <a
                href="https://drive.google.com/file/d/103lKPxN7Ewj8b7hKALzLvG-hlqj0ubzU/view?usp=share_link"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 p-5 rounded-3xl glass border border-white/5 hover:border-[#ca2851]/30 flex items-center justify-between group transition-all duration-300 interactive"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-[#ca2851] group-hover:scale-110 transition-transform duration-300">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white mb-0.5">Curriculum Vitae</h4>
                    <p className="text-[10px] text-mono text-[#a0a0a0]">Download Resume PDF File</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#a0a0a0] group-hover:text-white transition-colors duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
