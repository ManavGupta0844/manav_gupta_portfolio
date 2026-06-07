"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  live?: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Motion values for tracking mouse positioning
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXPercentage = useMotionValue(50);
  const mouseYPercentage = useMotionValue(50);

  // Smooth springs for rotational physics
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), {
    damping: 20,
    stiffness: 150,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), {
    damping: 20,
    stiffness: 150,
  });

  const radialBg = useTransform(
    [mouseXPercentage, mouseYPercentage],
    ([px, py]) => `radial-gradient(350px circle at ${px}% ${py}%, rgba(99, 102, 241, 0.15), transparent 80%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse relative position within the card boundaries (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);

    // Coordinate percentage mapping (0 to 100)
    const px = ((e.clientX - rect.left) / width) * 100;
    const py = ((e.clientY - rect.top) / height) * 100;
    mouseXPercentage.set(px);
    mouseYPercentage.set(py);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
    mouseXPercentage.set(50);
    mouseYPercentage.set(50);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="w-full relative rounded-2xl glass-panel p-6 md:p-8 flex flex-col justify-between group cursor-pointer transition-all duration-300"
    >
      {/* Decorative backdrop gradients that glow on hover */}
      <div 
        className="absolute -inset-px rounded-2xl bg-gradient-to-tr from-accent-indigo/10 via-transparent to-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ transform: "translateZ(-10px)" }}
      />
      
      {/* Radial Cursor Reflection Glow Highlight */}
      <motion.div 
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
        style={{ background: radialBg }}
      />

      <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
        {/* Project Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent-indigo/35 transition-colors">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-indigo to-accent-cyan">
              {project.title[0]}
            </span>
          </div>

          {/* Links */}
          <div className="flex space-x-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 text-gray-400 hover:text-white transition-all duration-300"
                title="View GitHub Repository"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 text-gray-400 hover:text-white transition-all duration-300"
                title="View Live Site"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-bold text-gray-100 group-hover:text-white transition-colors mb-3">
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="text-sm text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
          {project.description}
        </p>
      </div>

      {/* Project Stack Badges */}
      <div 
        style={{ transform: "translateZ(20px)" }} 
        className="relative z-10 flex flex-wrap gap-2 mt-auto"
      >
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-[10px] font-mono font-medium tracking-wider uppercase px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-gray-400 group-hover:text-accent-cyan group-hover:border-accent-cyan/25 transition-all duration-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
