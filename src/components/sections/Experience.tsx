"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle, Server, Database, ShieldAlert, Zap, Globe, Sparkles } from "lucide-react";

interface Achievement {
  title: string;
  tech: string[];
  description: string;
  details: string[];
  icon: React.ReactNode;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Business Availability Feature",
    tech: ["Java", "React.js", "React Native"],
    description: "Developed a scheduling system for businesses to update their availability via web or mobile.",
    details: ["Reduced end customer complaints by 28% and improved overall customer satisfaction scores."],
    icon: <Calendar className="w-5 h-5 text-accent-indigo" />
  },
  {
    title: "Analytics Dashboard",
    tech: ["Java", "Kubernetes", "BigQuery", "Elasticsearch"],
    description: "Developed a dashboard for business owners to track various operational and revenue KPIs.",
    details: ["Created a pipeline using CronJobs to index high volumes of analytics data into Elasticsearch, reducing query costs and improving data aggregation."],
    icon: <Database className="w-5 h-5 text-accent-cyan" />
  },
  {
    title: "New Business Onboarding",
    tech: ["Node.js", "React.js", "Next.js"],
    description: "Designed and developed asynchronous workflows for onboarding new businesses onto the platform.",
    details: ["Enabled real-time progress tracking of merchant applications across multiple registration checkpoints."],
    icon: <Zap className="w-5 h-5 text-amber-400" />
  },
  {
    title: "Codebase Migration",
    tech: ["Next.js", "React.js", "TypeScript"],
    description: "Migrated legacy frontend classes to a modern, maintainable component-based architecture.",
    details: ["Released in modular phases via iframe structures to ensure seamless integrations and uninterrupted 24/7 service."],
    icon: <Globe className="w-5 h-5 text-accent-purple" />
  },
  {
    title: "AI-driven Insights for Businesses",
    tech: ["Python", "Flask", "Node.js", "OpenAI GPT-5"],
    description: "Developed an AI-driven sentiment analysis dashboard for premium business users.",
    details: ["Surfaced key actionable insights based on customer feedback trends to refine promotional strategies."],
    icon: <Sparkles className="w-5 h-5 text-emerald-400" />
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-white/5 bg-[#030303]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 items-center text-center">
          <div className="flex items-center space-x-2 text-accent-indigo mb-2">
            <Briefcase className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Professional Timeline
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent-indigo to-accent-purple rounded-full mt-4" />
        </div>

        {/* Company Card Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-16 rounded-2xl glass-panel-glow border-white/5 p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Briefcase className="w-40 h-40 text-white" />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white">Software Developer</h3>
              <p className="text-accent-cyan font-semibold text-sm mt-1">
                MountBlue Technologies <span className="text-gray-400 font-normal">(Client: Magicpin)</span>
              </p>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 font-mono text-sm bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 w-fit">
              <Calendar className="w-4 h-4 text-accent-indigo" />
              <span>April 2025 – April 2026</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-300 leading-relaxed mt-6 border-t border-white/5 pt-6">
            Core developer responsible for developing end-to-end features, optimizing performance, and improving user experience across web and mobile platforms. Built scalable backend pipelines and AI-driven dashboards empowering merchants in production.
          </p>
        </motion.div>

        {/* Timeline Achievements */}
        <div className="relative max-w-4xl mx-auto pl-6 md:pl-0">
          
          {/* Vertical Timeline Central Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-indigo via-accent-purple to-accent-cyan opacity-25 -translate-x-1/2" />

          {ACHIEVEMENTS.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={item.title} className="relative md:grid md:grid-cols-2 gap-8 mb-12 last:mb-0 pl-10 md:pl-0">
                
                {/* Visual Connector Dot */}
                <div className="absolute left-6 md:left-1/2 w-8 h-8 rounded-full bg-[#030303] border border-accent-indigo/60 -translate-x-1/2 flex items-center justify-center z-10 shadow-lg shadow-accent-indigo/25">
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-accent-indigo to-accent-cyan" />
                </div>

                {/* Single Timeline Card Container */}
                <div className={`flex w-full ${isLeft ? "md:col-start-1 md:justify-end" : "md:col-start-2 md:justify-start"}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="w-full md:max-w-md rounded-xl glass-panel p-6 border-white/5 relative group hover:border-white/15"
                  >
                    {/* Icon & Title */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-10 h-10 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center transition-colors ${
                        isLeft ? "group-hover:border-accent-indigo/35" : "group-hover:border-accent-purple/35"
                      }`}>
                        {item.icon}
                      </div>
                      <h4 className={`text-base font-bold text-white transition-colors leading-snug ${
                        isLeft ? "group-hover:text-accent-indigo" : "group-hover:text-accent-purple"
                      }`}>
                        {item.title}
                      </h4>
                    </div>
                    
                    <p className="text-xs text-gray-300 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Detail points */}
                    <ul className="space-y-2 mb-5">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="text-xs text-gray-400 flex items-start space-x-2">
                          <span className={`font-bold ${isLeft ? "text-accent-indigo" : "text-accent-purple"}`}>•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                      {item.tech.map((t) => (
                        <span key={t} className="text-[9px] font-mono text-accent-cyan bg-accent-cyan/5 border border-accent-cyan/10 px-2 py-0.5 rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
