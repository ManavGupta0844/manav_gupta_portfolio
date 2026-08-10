"use client";

import { motion } from "framer-motion";
import { Cpu, Code2, Monitor, Database, Settings, Sparkles } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: string[];
}

export default function Skills() {
  const SKILL_CATEGORIES: SkillCategory[] = [
    {
      title: "Languages",
      icon: <Code2 className="w-5 h-5 text-amber-400" />,
      color: "border-amber-500/20 text-amber-400",
      skills: ["Java", "JavaScript", "TypeScript", "Python"],
    },
    {
      title: "Frameworks & Frontend",
      icon: <Monitor className="w-5 h-5 text-cyan-400" />,
      color: "border-cyan-500/20 text-cyan-400",
      skills: ["React.js", "Next.js", "React Native"],
    },
    {
      title: "Backend & APIs",
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      color: "border-emerald-500/20 text-emerald-400",
      skills: ["Node.js", "Flask"],
    },
    {
      title: "Databases",
      icon: <Database className="w-5 h-5 text-blue-400" />,
      color: "border-blue-500/20 text-blue-400",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "BigQuery"],
    },
    {
      title: "Tools & DevOps",
      icon: <Settings className="w-5 h-5 text-orange-400" />,
      color: "border-orange-500/20 text-orange-400",
      skills: ["Git", "Docker", "Elasticsearch", "Redis", "Kubernetes"],
    },
    {
      title: "AI Tools & Models",
      icon: <Sparkles className="w-5 h-5 text-purple-400" />,
      color: "border-purple-500/20 text-purple-400",
      skills: ["Cursor", "GitHub Copilot", "Claude Code", "OpenAI GPT-5"],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="skills" className="py-24 border-t border-white/5 bg-gradient-to-b from-[#060608] to-[#030303]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 items-center text-center">
          <div className="flex items-center space-x-2 text-accent-cyan mb-2">
            <Cpu className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            My Technology Stack
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent-cyan to-accent-indigo rounded-full mt-4" />
        </div>

        {/* Skills Category Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="rounded-2xl p-6 glass-panel border-white/5 relative group hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`p-2 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center`}>
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-accent-cyan transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium tracking-wide bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300 hover:text-white transition-all cursor-default"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative bottom glow bar */}
              <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-white/5 to-transparent mt-8 group-hover:via-accent-cyan/20 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
