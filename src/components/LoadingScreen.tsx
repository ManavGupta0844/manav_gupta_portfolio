"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STATS_MESSAGES = [
  "Initializing WebGL Renderer...",
  "Loading 3D Tech Globe...",
  "Mapping Skills & Experience Matrix...",
  "Preparing Interactive Portfolio...",
  "Ready!"
];

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate loading progress
    const duration = 2000; // 2 seconds
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 300);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress < 25) setMessageIndex(0);
    else if (progress < 50) setMessageIndex(1);
    else if (progress < 75) setMessageIndex(2);
    else if (progress < 95) setMessageIndex(3);
    else setMessageIndex(4);
  }, [progress]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030303]"
        >
          {/* Decorative glowing background gradients */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 glow-orb-indigo animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 glow-orb-purple animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

          <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6">
            {/* Visual Logo / Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-8 relative flex items-center justify-center w-20 h-20 rounded-2xl glass-panel border-accent-indigo/30"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-accent-indigo/10 to-accent-purple/10 animate-pulse-glow" />
              <span className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-accent-indigo to-accent-cyan">
                MG
              </span>
            </motion.div>

            {/* Title / Brand */}
            <h2 className="text-xl font-bold text-gray-200 tracking-wider mb-2">
              MANAV GUPTA
            </h2>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-8">
              Software Developer Portfolio
            </p>

            {/* Custom Progress Bar */}
            <div className="w-full h-1.5 bg-gray-950 rounded-full border border-white/5 overflow-hidden mb-4 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan rounded-full"
                style={{ width: `${progress}%` }}
                layoutId="loading-bar-fill"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse-glow" style={{ width: "30%", left: `${progress - 30}%` }} />
            </div>

            {/* Percentage & Loading Message */}
            <div className="flex justify-between w-full text-xs text-gray-400 font-mono">
              <motion.span
                key={messageIndex}
                initial={{ y: 5, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -5, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-accent-cyan"
              >
                {STATS_MESSAGES[messageIndex]}
              </motion.span>
              <span className="font-bold text-gray-300">{Math.floor(progress)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
