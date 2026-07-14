"use client";

import Navigation from "./components/layout/Navigation";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Achievements from "./components/sections/Achievements";
import OpenSource from "./components/sections/OpenSource";
import Education from "./components/sections/Education";
import Certifications from "./components/sections/Certifications";
import FunFacts from "./components/sections/FunFacts";
import Contact from "./components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#111111] overflow-hidden flex flex-col">
      {/* Sections Wrapper */}
      <div className="flex-1 w-full flex flex-col">
        {/* 1. Hero Landing */}
        <Hero />

        {/* 2. About Narrative */}
        <About />

        {/* 3. Skills Interactive Grid */}
        <Skills />

        {/* 4. Projects Showcase */}
        <Projects />

        {/* 5. Experience Timeline */}
        <Experience />

        {/* 6. Achievements Showcase */}
        <Achievements />

        {/* 7. Open Source Dashboard */}
        <OpenSource />

        {/* 8. Education Details */}
        <Education />

        {/* 9. Certifications Checklist */}
        <Certifications />

        {/* 10. Fun Facts */}
        <FunFacts />

        {/* 11. Contact Form Card */}
        <Contact />
      </div>

      {/* Navigation & Footer elements */}
      <Navigation />
      <Footer />
    </main>
  );
}
