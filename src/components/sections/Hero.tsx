"use client";

import { motion } from "framer-motion";
import { ArrowDown, Code, ArrowUpRight, Mail } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically load the TechGlobe component with SSR disabled
const TechGlobe = dynamic(() => import("../TechGlobe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[450px] flex items-center justify-center">
      <div className="relative flex items-center justify-center w-24 h-24">
        <div className="absolute inset-0 rounded-full border-t-2 border-accent-indigo animate-spin" />
        <span className="text-xs font-mono text-gray-500">Loading 3D...</span>
      </div>
    </div>
  ),
});

export default function Hero() {
  const scrollSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden max-w-7xl mx-auto px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        
        {/* Hero Left Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border-accent-indigo/20 w-fit mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
              Open to Opportunities
            </span>
          </motion.div>

          {/* Subheading/Intro */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight"
          >
            Hi, I&apos;m{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan">
              Manav Gupta
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl font-bold text-gray-400 mb-6 flex items-center gap-2.5"
          >
            <Code className="w-6 h-6 text-accent-cyan" />
            Software Developer
          </motion.h2>

          {/* Description / Headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed mb-10"
          >
            Software Developer with hands-on experience in building{" "}
            <span className="text-white font-semibold underline decoration-accent-indigo underline-offset-4">
              full-stack applications
            </span>{" "}
            across web and mobile platforms. Specialized in optimizing performance, building scalable systems, and integrating AI-driven insights.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollSection("projects")}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan text-white text-sm font-semibold tracking-wide shadow-lg shadow-accent-indigo/25 hover:shadow-accent-indigo/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              View Projects
            </button>
            
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollSection("contact");
              }}
              className="px-6 py-3.5 rounded-xl glass-panel text-white hover:text-white border-white/5 hover:border-white/20 text-sm font-semibold tracking-wide flex items-center space-x-2 transition-all"
            >
              <Mail className="w-4 h-4 text-accent-cyan" />
              <span>Contact Me</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl text-gray-400 hover:text-white hover:underline text-sm font-semibold tracking-wide flex items-center space-x-1 transition-all cursor-pointer"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Hero Right Content (3D Tech Globe) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="w-full max-w-[500px] aspect-square rounded-full relative">
            {/* Ambient decorative lighting orbits */}
            <div className="absolute inset-0 rounded-full border border-dashed border-accent-indigo/15 animate-spin-slow pointer-events-none" />
            <div className="absolute inset-4 rounded-full border border-dashed border-accent-purple/10 animate-spin-slow pointer-events-none" style={{ animationDirection: "reverse" }} />
            <TechGlobe />
          </div>
        </motion.div>
      </div>

      {/* Down arrow anchor */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
        onClick={() => scrollSection("about")}
      >
        <span className="text-[10px] font-mono tracking-widest text-gray-500 group-hover:text-gray-300 uppercase mb-2 transition-colors">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-accent-indigo group-hover:text-accent-cyan transition-colors" />
        </motion.div>
      </motion.div>
    </section>
  );
}
