"use client";

import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import ProjectCard from "../ProjectCard";

interface Project {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  live?: string;
}

const PROJECTS: Project[] = [
  {
    title: "EventBuddy",
    description: "An interactive event management platform featuring multi-role authentication (Admin, Manager, User), dashboard workflows, and complete booking flows backed by a relational database schema.",
    stack: ["React.js", "Java", "PostgreSQL", "JWT"],
    github: "https://github.com/ManavGupta0844",
  },
  {
    title: "Expense Tracker",
    description: "A comprehensive full-stack expense management application with user authentication, secure CRUD operations for transactions, categories, and responsive data visualizations.",
    stack: ["React.js", "Java", "Express", "MongoDB", "JWT"],
    github: "https://github.com/ManavGupta0844",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-white/5 bg-gradient-to-b from-[#030303] to-[#060608]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 items-center text-center">
          <div className="flex items-center space-x-2 text-accent-cyan mb-2">
            <FolderGit2 className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Featured University Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent-cyan to-accent-indigo rounded-full mt-4" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
