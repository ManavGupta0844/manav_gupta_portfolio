"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Terminal, MapPin, Sparkles, Server } from "lucide-react";

interface TerminalLine {
  command?: string;
  output: React.ReactNode;
}

export default function About() {
  const [terminalInput, setTerminalInput] = useState("");
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      command: "cat profile.json",
      output: (
        <div className="pl-4 border-l border-white/5 space-y-1">
          <p>&ldquo;<span className="text-accent-cyan">name</span>&rdquo;: &ldquo;Manav Gupta&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">role</span>&rdquo;: &ldquo;Software Developer&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">focus</span>&rdquo;: &ldquo;Full-stack Systems, Performance, Scalability&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">location</span>&rdquo;: &ldquo;Bangalore, India&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">motto</span>&rdquo;: &ldquo;Solve real-world problems with scalable code.&rdquo;</p>
        </div>
      )
    }
  ]);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let output: React.ReactNode;

    if (trimmed === "help") {
      output = (
        <div className="pl-4 border-l border-white/5 space-y-1 text-gray-400">
          <p>Available commands:</p>
          <p><span className="text-accent-cyan">cat profile.json</span> - View basic profile metadata</p>
          <p><span className="text-accent-cyan">npm run skills</span> - View core technical stack list</p>
          <p><span className="text-accent-cyan">node contact.js</span> - Get contact connection details</p>
          <p><span className="text-accent-cyan">whoami</span> - Display your current guest role</p>
          <p><span className="text-accent-cyan">clear</span> - Clear output history</p>
        </div>
      );
    } else if (trimmed === "cat profile.json") {
      output = (
        <div className="pl-4 border-l border-white/5 space-y-1">
          <p>&ldquo;<span className="text-accent-cyan">name</span>&rdquo;: &ldquo;Manav Gupta&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">role</span>&rdquo;: &ldquo;Software Developer&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">focus</span>&rdquo;: &ldquo;Full-stack Systems, Performance, Scalability&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">location</span>&rdquo;: &ldquo;Bangalore, India&rdquo;,</p>
          <p>&ldquo;<span className="text-accent-cyan">motto</span>&rdquo;: &ldquo;Solve real-world problems with scalable code.&rdquo;</p>
        </div>
      );
    } else if (trimmed === "npm run skills") {
      output = (
        <div className="pl-4 border-l border-white/5 space-y-1">
          <p className="text-emerald-400">✓ Languages: Java, JavaScript, TypeScript, Python</p>
          <p className="text-emerald-400">✓ Frameworks: React.js, Next.js, React Native, Node.js, Flask</p>
          <p className="text-emerald-400">✓ Databases: MongoDB, PostgreSQL, MySQL, BigQuery</p>
          <p className="text-emerald-400">✓ Tools & AI: Git, Docker, Elasticsearch, Redis, OpenAI GPT-5</p>
        </div>
      );
    } else if (trimmed === "node contact.js") {
      output = (
        <div className="pl-4 border-l border-white/5 space-y-1">
          <p>Phone: <a href="tel:+918544970148" className="text-accent-cyan hover:underline">+91 8544970148</a></p>
          <p>Email: <a href="mailto:gmanav405@gmail.com" className="text-accent-cyan hover:underline">gmanav405@gmail.com</a></p>
          <p>LinkedIn: <a href="https://linkedin.com/in/manav-gupta2804" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline">linkedin.com/in/manav-gupta2804</a></p>
          <p>GitHub: <a href="https://github.com/ManavGupta0844" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline">github.com/ManavGupta0844</a></p>
        </div>
      );
    } else if (trimmed === "whoami") {
      output = (
        <div className="pl-4 border-l border-white/5 text-accent-purple">
          <p>guest@recruiter.com - Looking to hire a talented Software Developer!</p>
        </div>
      );
    } else if (trimmed === "clear") {
      setHistory([]);
      setTerminalInput("");
      return;
    } else if (trimmed === "") {
      output = null;
    } else {
      output = (
        <div className="pl-4 border-l border-rose-500/20 text-rose-400">
          Command not found: &apos;{cmd}&apos;. Type &apos;help&apos; for available commands.
        </div>
      );
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
    setTerminalInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(terminalInput);
    }
  };

  return (
    <section id="about" className="relative py-24 border-t border-white/5 bg-gradient-to-b from-[#030303] to-[#060608]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center space-x-2 text-accent-indigo mb-2">
            <User className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            My Background & Approach
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent-indigo to-accent-cyan rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col space-y-6 text-gray-300 leading-relaxed text-base"
          >
            <p className="text-lg text-white font-medium">
              Software Developer with hands-on experience in building full-stack applications. Adept in developing end-to-end features, optimizing performance, and improving user experience across web and mobile platforms.
            </p>
            <p>
              I have engineered cross-platform scheduling solutions that <span className="text-accent-cyan font-semibold">reduced customer complaints by 28%</span>, automated data pipelines using Kubernetes CronJobs to index high volumes into Elasticsearch, and implemented secure asynchronous business onboarding flows.
            </p>
            <p>
              Whether it is migrating legacy frontends to modular component-based architectures or creating AI-driven sentiment analysis dashboards powered by LLMs (OpenAI GPT-5), I approach software engineering with a focus on scalability, reliability, and real-world business impact.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-accent-indigo/10 border border-accent-indigo/25 text-accent-indigo">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Location</h4>
                  <p className="text-xs text-gray-400">Bangalore, India</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-accent-purple/10 border border-accent-purple/25 text-accent-purple">
                  <Server className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Experience</h4>
                  <p className="text-xs text-gray-400">Full-Stack & Mobile Development</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Card/Terminal mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl glass-panel-glow border-white/5 overflow-hidden shadow-2xl relative">
              
              {/* Terminal Header */}
              <div className="bg-[#0b0b0f] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-[10px] font-mono text-gray-500 flex items-center gap-1.5">
                  <Terminal className="w-3 h-3" />
                  <span>manav_gupta.sh</span>
                </div>
                <div className="w-10" />
              </div>

              {/* Terminal Quick Actions */}
              <div className="bg-[#0c0c11] px-4 py-2.5 border-b border-white/5 flex flex-wrap items-center gap-2 text-[10px] font-mono text-gray-500 select-none">
                <span>Try clicking:</span>
                {["help", "npm run skills", "node contact.js", "clear"].map((qcmd) => (
                  <button
                    key={qcmd}
                    onClick={() => handleCommand(qcmd)}
                    className="px-2 py-0.5 rounded bg-white/5 border border-white/5 hover:border-accent-cyan/30 hover:text-white transition-colors cursor-pointer"
                  >
                    {qcmd}
                  </button>
                ))}
              </div>

              {/* Terminal Body */}
              <div ref={terminalBodyRef} className="p-6 font-mono text-xs text-gray-400 space-y-4 bg-black/45 h-72 overflow-y-auto scrollbar-thin">
                {history.map((line, index) => (
                  <div key={index} className="space-y-2">
                    {line.command && (
                      <div>
                        <span className="text-accent-indigo">manav-gupta ~ </span>
                        <span className="text-gray-300">{line.command}</span>
                      </div>
                    )}
                    {line.output}
                  </div>
                ))}
                
                {/* Active Input Line */}
                <div className="flex items-center">
                  <span className="text-accent-indigo shrink-0">manav-gupta ~ </span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none outline-none text-gray-300 font-mono text-xs flex-1 ml-1.5 focus:ring-0"
                    placeholder="type command..."
                    aria-label="Terminal input"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
