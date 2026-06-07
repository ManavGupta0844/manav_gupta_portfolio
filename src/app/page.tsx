import React from "react";
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import LoadingScreen from "@/components/LoadingScreen";

// Import sections
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Metrics from "@/components/sections/Metrics";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/* Visual Loader Overlay */}
      <LoadingScreen />

      {/* Floating Sticky Navigation Bar */}
      <Navbar />

      {/* Canvas Particle Starfield Background */}
      <ParticleBackground />

      {/* Background Glowing Ambient Orbs */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] glow-orb-indigo opacity-70 pointer-events-none z-0" />
      <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] glow-orb-purple opacity-70 pointer-events-none z-0" />

      {/* Main Single Page Scrolling Container */}
      <main className="relative z-10 flex flex-col w-full overflow-hidden">
        {/* Anchor point for scroll back to top */}
        <div id="top" className="absolute top-0 left-0 w-1 h-1 pointer-events-none" />

        <Hero />
        <About />
        <Metrics />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}
