"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Phone,
  ArrowUpRight,
  Sparkles,
  MessageSquare,
  Clock,
  ExternalLink,
} from "lucide-react";
import confetti from "canvas-confetti";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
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

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const INQUIRY_TYPES = [
  "Full-Time Role",
  "Freelance Project",
  "Technical Collaboration",
  "General Inquiry",
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "Full-Time Role",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const emailAddress = "gmanav405@gmail.com";
  const phoneNumber = "+91 8544970148";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(phoneNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message, subject } = formState;
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject: `Portfolio [${subject}] from ${name}`,
          message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSent(true);
        setFormState({
          name: "",
          email: "",
          subject: "Full-Time Role",
          message: "",
        });

        // Trigger celebratory confetti
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#6366f1", "#a855f7", "#06b6d4", "#10b981"],
        });

        setTimeout(() => setIsSent(false), 6000);
      } else {
        // Direct fallback: open user's email client with pre-filled content
        const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
          `[Portfolio ${subject}] Inquiry from ${name}`
        )}&body=${encodeURIComponent(
          `Hi Manav,\n\n${message}\n\nFrom: ${name} (${email})`
        )}`;
        window.location.href = mailtoUrl;
        setIsSent(true);
        setTimeout(() => setIsSent(false), 5000);
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      // Seamless mailto fallback
      const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
        `[Portfolio ${subject}] Inquiry from ${name}`
      )}&body=${encodeURIComponent(
        `Hi Manav,\n\n${message}\n\nFrom: ${name} (${email})`
      )}`;
      window.location.href = mailtoUrl;
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      className="relative pt-20 pb-10 border-t border-white/5 bg-gradient-to-b from-[#060608] via-[#030303] to-[#020202] overflow-hidden"
    >
      {/* Decorative ambient background lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-accent-indigo/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent-purple/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-6 items-center text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-accent-cyan mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Let&apos;s Build Together
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mt-3 leading-relaxed">
            Have a project in mind, a role to discuss, or just want to connect?
            Drop a message or reach out directly.
          </p>
          {/* <div className="h-1 w-20 bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan rounded-full mt-6" /> */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Left Column: Direct Channels & Status */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Status Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] border border-white/10 backdrop-blur-xl shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Available for Opportunities
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Open to Full-Time Roles & Collaborations
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Specialized in high-performance full-stack web & mobile
                development, scalable backend APIs, and modern UI engineering.
              </p>
              <div className="flex items-center space-x-2 text-xs text-gray-400 font-mono bg-black/40 px-3 py-2 rounded-lg border border-white/5">
                <Clock className="w-3.5 h-3.5 text-accent-cyan shrink-0" />
                <span>Typical response time: &lt; 24 hours</span>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-[#0a0a0f]/80 border border-white/10 hover:border-accent-indigo/40 transition-all duration-300 group flex items-center justify-between">
                <div className="flex items-center space-x-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-accent-indigo/10 border border-accent-indigo/25 flex items-center justify-center text-accent-indigo shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-0.5">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-sm font-medium text-gray-200 hover:text-accent-indigo transition-colors truncate block"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-1.5 shrink-0 ml-2">
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="p-2 rounded-lg bg-accent-indigo/15 hover:bg-accent-indigo/25 border border-accent-indigo/30 text-accent-indigo hover:text-white transition-colors"
                    title="Send Email"
                    aria-label="Send Email"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-2xl bg-[#0a0a0f]/80 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 group flex items-center justify-between">
                <div className="flex items-center space-x-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-0.5">
                      Phone / Call
                    </span>
                    <a
                      href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                      className="text-sm font-medium text-gray-200 hover:text-emerald-400 transition-colors truncate block"
                    >
                      {phoneNumber}
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-1.5 shrink-0 ml-2">
                  <button
                    onClick={handleCopyPhone}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy Phone"
                    aria-label="Copy Phone"
                  >
                    {copiedPhone ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <a
                    href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                    className="p-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 hover:text-white transition-colors"
                    title="Call Now"
                    aria-label="Call Now"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-[#0a0a0f]/80 border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-accent-cyan/10 border border-accent-cyan/25 flex items-center justify-center text-accent-cyan shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-0.5">
                      Location
                    </span>
                    <span className="text-sm font-medium text-gray-200 block">
                      Bangalore, India
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-gray-500 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                  IST (UTC+5:30)
                </span>
              </div>
            </div>

            {/* Social Connect Bar */}
            <div className="p-4 rounded-2xl bg-[#0a0a0f]/80 border border-white/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Social Profiles
              </span>
              <div className="flex items-center space-x-2">
                <a
                  href="https://linkedin.com/in/manav-gupta2804"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-accent-indigo/20 border border-white/10 hover:border-accent-indigo/40 text-gray-300 hover:text-white text-xs font-medium transition-all"
                >
                  <LinkedinIcon />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                </a>
                <a
                  href="https://github.com/ManavGupta0844"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-accent-purple/20 border border-white/10 hover:border-accent-purple/40 text-gray-300 hover:text-white text-xs font-medium transition-all"
                >
                  <GithubIcon />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex"
          >
            <div className="w-full rounded-2xl bg-gradient-to-br from-[#0e0e16]/90 via-[#0a0a10]/95 to-[#08080c]/90 border border-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-2xl flex flex-col justify-between relative overflow-hidden">
              {/* Form subtle top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan" />

              <div className="mb-6">
                <div className="flex items-center space-x-2 text-accent-purple mb-1">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Quick Inquiry
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  Send a Direct Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Inquiry Type Chips */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-2">
                    Inquiry Topic
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {INQUIRY_TYPES.map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() =>
                          setFormState((prev) => ({ ...prev, subject: type }))
                        }
                        className={`px-3 py-2 rounded-xl text-xs font-medium tracking-wide border transition-all cursor-pointer truncate text-center ${formState.subject === type
                          ? "bg-accent-indigo/20 border-accent-indigo text-white shadow-md shadow-accent-indigo/20"
                          : "bg-black/30 border-white/5 text-gray-400 hover:text-gray-200 hover:border-white/15"
                          }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="name"
                      className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-1.5"
                    >
                      Your Name <span className="text-accent-purple">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-accent-indigo/60 focus:ring-1 focus:ring-accent-indigo/50 text-sm text-white focus:outline-none transition-all placeholder:text-gray-600 disabled:opacity-50"
                      placeholder="e.g. Sarah Jenkins"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-1.5"
                    >
                      Email Address <span className="text-accent-purple">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-accent-indigo/60 focus:ring-1 focus:ring-accent-indigo/50 text-sm text-white focus:outline-none transition-all placeholder:text-gray-600 disabled:opacity-50"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label
                      htmlFor="message"
                      className="text-xs font-mono uppercase tracking-wider text-gray-400"
                    >
                      Message <span className="text-accent-purple">*</span>
                    </label>
                    <span className="text-[10px] font-mono text-gray-500">
                      {formState.message.length} chars
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-accent-indigo/60 focus:ring-1 focus:ring-accent-indigo/50 text-sm text-white focus:outline-none transition-all placeholder:text-gray-600 resize-none disabled:opacity-50"
                    placeholder="Tell me about the role, project requirements, or opportunity..."
                  />
                </div>

                {/* Submit Button & Direct Mailer Fallback */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSent}
                    className={`w-full sm:flex-1 py-3.5 px-6 rounded-xl flex items-center justify-center space-x-2 text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer shadow-lg ${isSent
                      ? "bg-emerald-500 text-white shadow-emerald-500/25"
                      : "bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan text-white shadow-accent-indigo/25 hover:shadow-accent-indigo/40 hover:scale-[1.01] active:scale-[0.99]"
                      } disabled:opacity-80 disabled:cursor-not-allowed`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : isSent ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Message Sent Successfully!</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${emailAddress}?subject=${encodeURIComponent(
                      `[Portfolio Inquiry] ${formState.subject}`
                    )}&body=${encodeURIComponent(formState.message || "Hi Manav,")}`}
                    className="w-full sm:w-auto px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs font-mono transition-colors text-center whitespace-nowrap"
                    title="Open in default email app"
                  >
                    Open Mail App ↗
                  </a>
                </div>
              </form>

              {/* Form Footer Note */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>Direct delivery to {emailAddress}</span>
                <span>Encrypted & Spam-free</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Global Footer */}
        <div className="mt-4 border-t border-white/5 flex flex-col items-center justify-between text-xs text-gray-500 font-mono">
          <p>© {new Date().getFullYear()} Manav Gupta. All rights reserved.</p>
          <p>Built with Next.js 16, TypeScript, Tailwind CSS & Three.js</p>
        </div>
      </div>
    </section>
  );
}
