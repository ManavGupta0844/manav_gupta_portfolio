"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Zap, TrendingUp, ShieldCheck } from "lucide-react";

interface MetricItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  description: string;
  color: string;
  bgGlow: string;
}

function Counter({
  value,
  suffix,
  duration = 1.5,
}: {
  value: number;
  suffix: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    const totalSteps = 60;
    const stepValue = end / totalSteps;
    const stepTime = (duration * 1000) / totalSteps;
    
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= totalSteps) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(stepValue * currentStep));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return (
    <span ref={ref} className="font-extrabold tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Metrics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const METRICS: MetricItem[] = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      value: 28,
      suffix: "%",
      label: "Complaints Reduced",
      description: "Achieved via cross-platform merchant availability scheduling system.",
      color: "from-emerald-400 to-teal-600",
      bgGlow: "rgba(52, 211, 153, 0.08)",
    },
    {
      icon: <Zap className="w-6 h-6 text-accent-cyan" />,
      value: 10000,
      suffix: "+",
      label: "Active Daily Sessions",
      description: "High-concurrency session tracking using Redis cache and optimized JWTs.",
      color: "from-accent-cyan to-teal-500",
      bgGlow: "rgba(6, 182, 212, 0.08)",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-accent-purple" />,
      value: 2500,
      suffix: "+",
      label: "Business Activations",
      description: "Enabled through asynchronous workflows with real-time status syncing.",
      color: "from-accent-purple to-pink-600",
      bgGlow: "rgba(168, 85, 247, 0.08)",
    },
    {
      icon: <Users className="w-6 h-6 text-accent-indigo" />,
      value: 12000,
      suffix: "+",
      label: "Merchants Served",
      description: "Scale of business owners benefiting from production full-stack systems.",
      color: "from-accent-indigo to-indigo-700",
      bgGlow: "rgba(99, 102, 241, 0.08)",
    },
  ];

  return (
    <section ref={containerRef} className="py-20 border-t border-white/5 bg-[#030303]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro info */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="text-xs font-mono uppercase tracking-widest text-accent-indigo mb-2">
            Metrics & Performance
          </h3>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Measurable Production Impact
          </h2>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl p-6 glass-panel border-white/5 flex flex-col justify-between overflow-hidden group hover:border-white/10 transition-all duration-300"
            >
              {/* Background gradient orb glow */}
              <div
                className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundColor: metric.bgGlow }}
              />

              <div>
                {/* Metric Icon */}
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-accent-indigo/30 transition-all">
                  {metric.icon}
                </div>

                {/* Counter */}
                <h3 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-100 to-gray-400 mb-2">
                  <Counter value={metric.value} suffix={metric.suffix} />
                </h3>

                {/* Label */}
                <h4 className="text-sm font-semibold text-gray-200 mb-3 group-hover:text-white transition-colors">
                  {metric.label}
                </h4>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
