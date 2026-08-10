"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";

interface CertificationItem {
  title: string;
  issuer: string;
  detail?: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Data Structures and Algorithms",
    issuer: "Coursera",
    detail: "Core algorithms, data structure design, time & space complexity optimization",
  },
  {
    title: "Software Engineering Specialization",
    issuer: "Coursera",
    detail: "System design, software architecture patterns, and agile engineering practices",
  },
  {
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    detail: "Verified expertise in React, component architecture, state management, and modern JS",
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 border-t border-white/5 bg-[#030303]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Grid: Education (Left) & Certifications (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex flex-col justify-start"
          >
            <div className="flex items-center space-x-2 text-accent-indigo mb-2">
              <GraduationCap className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Education</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-8">
              Academic Background
            </h2>

            {/* Chitkara University Card */}
            <div className="rounded-2xl glass-panel p-6 md:p-8 border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-indigo to-accent-purple" />
              
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h3 className="text-xl font-bold text-white group-hover:text-accent-indigo transition-colors">
                  Chitkara University
                </h3>
                <div className="flex items-center space-x-1.5 text-xs text-gray-400 font-mono bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                  <Calendar className="w-3.5 h-3.5 text-accent-indigo" />
                  <span>2021 – 2025</span>
                </div>
              </div>

              <h4 className="text-base font-semibold text-gray-200 mb-2">
                Bachelor of Engineering
              </h4>
              <p className="text-sm text-accent-cyan font-mono mb-6">
                Computer Science & Engineering
              </p>

              <div className="flex items-center space-x-4 border-t border-white/5 pt-6 mt-6">
                <div className="w-12 h-12 rounded-xl bg-accent-indigo/10 border border-accent-indigo/20 flex items-center justify-center text-accent-indigo">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-medium block">Cumulative Grade Point Average</span>
                  <span className="text-2xl font-black text-white font-mono">
                    8.74<span className="text-xs text-gray-500 font-normal"> / 10.0</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-6 flex flex-col justify-start"
          >
            <div className="flex items-center space-x-2 text-accent-cyan mb-2">
              <Award className="w-5 h-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Certifications</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-8">
              Professional Credentials
            </h2>

            {/* Certifications List */}
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl glass-panel p-5 border-white/5 relative group hover:border-white/10 transition-all duration-300 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/30 transition-all shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-gray-200 group-hover:text-white transition-colors truncate">
                        {cert.title}
                      </h4>
                      <span className="text-[10px] font-mono font-medium tracking-wide text-accent-cyan bg-accent-cyan/5 border border-accent-cyan/15 px-2 py-0.5 rounded-md shrink-0">
                        {cert.issuer}
                      </span>
                    </div>
                    {cert.detail && (
                      <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                        {cert.detail}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
