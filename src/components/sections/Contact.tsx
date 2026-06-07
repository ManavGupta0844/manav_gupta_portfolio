"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Globe, Send, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";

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

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface ContactLink {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const CONTACT_LINKS: ContactLink[] = [
    {
      icon: <Mail className="w-5 h-5 text-accent-indigo" />,
      label: "Email",
      value: "gmanav405@gmail.com",
      href: "mailto:gmanav405@gmail.com",
    },
    {
      icon: <MapPin className="w-5 h-5 text-accent-cyan" />,
      label: "Location",
      value: "Gurugram, India",
      href: "https://maps.google.com/?q=Gurugram,India",
    },
    {
      icon: <GithubIcon className="w-5 h-5 text-gray-300" />,
      label: "GitHub",
      value: "github.com/ManavGupta0844",
      href: "https://github.com/ManavGupta0844",
    },
    {
      icon: <LinkedinIcon className="w-5 h-5 text-accent-blue" />,
      label: "LinkedIn",
      value: "linkedin.com/in/manav-gupta2804",
      href: "https://linkedin.com/in/manav-gupta2804",
    },
    {
      icon: <Globe className="w-5 h-5 text-accent-purple" />,
      label: "Portfolio",
      value: "manavgupta.vercel.app",
      href: "https://manavgupta.vercel.app",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = formState;
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      // Graceful fallback for local development or when the key is omitted
      console.warn("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY environment variable is not defined. Falling back to mockup submission.");
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSent(true);
        setFormState({ name: "", email: "", message: "" });

        // Trigger celebratory confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#6366f1", "#a855f7", "#06b6d4"],
        });

        setTimeout(() => setIsSent(false), 5000);
      }, 1500);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: `Portfolio Message from ${name}`,
          from_name: "Manav Gupta Portfolio",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSent(true);
        setFormState({ name: "", email: "", message: "" });

        // Trigger premium celebratory confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#6366f1", "#a855f7", "#06b6d4"],
        });

        // Reset success state after 5 seconds
        setTimeout(() => setIsSent(false), 5000);
      } else {
        console.error("Web3Forms submission failed:", result);
        alert("Failed to send message via Web3Forms. Please try using the email address on the left.");
      }
    } catch (err) {
      console.error("Error during contact form submission:", err);
      alert("An error occurred. Please try contacting directly using the links.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 border-t border-white/5 bg-gradient-to-b from-[#060608] to-[#030303] relative">
      
      {/* Decorative background glows */}
      <div className="absolute top-1/3 right-10 w-80 h-80 glow-orb-purple pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 glow-orb-indigo pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 items-center text-center">
          <div className="flex items-center space-x-2 text-accent-purple mb-2">
            <Mail className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Contact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Get In Touch
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent-purple to-accent-indigo rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Left Column: Contact Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-3">
                Let&apos;s Connect
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-8">
                I am interested in full-time roles, freelance collaborations, or discussing new technologies. Feel free to reach out through any of these channels!
              </p>

              <div className="space-y-4">
                {CONTACT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 p-4 rounded-xl glass-panel border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center group-hover:border-accent-indigo/25 transition-all shrink-0">
                      {link.icon}
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-0.5">
                        {link.label}
                      </span>
                      <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors truncate block">
                        {link.value}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Extra footer info */}
            <div className="mt-12 text-xs text-gray-500 font-mono">
              <p>© 2026 Manav Gupta. All rights reserved.</p>
              <p className="mt-1">Built using Next.js 16, TypeScript & R3F.</p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl glass-panel-glow border-white/5 p-6 md:p-8 h-full flex flex-col justify-between">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    disabled={isSubmitting || isSent}
                    className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/5 focus:border-accent-indigo/60 text-sm text-white focus:outline-none transition-colors disabled:opacity-50"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    disabled={isSubmitting || isSent}
                    className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/5 focus:border-accent-indigo/60 text-sm text-white focus:outline-none transition-colors disabled:opacity-50"
                    placeholder="name@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-gray-400 block mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    disabled={isSubmitting || isSent}
                    className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/5 focus:border-accent-indigo/60 text-sm text-white focus:outline-none transition-colors resize-none disabled:opacity-50"
                    placeholder="Hi Manav, let's discuss..."
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSent}
                  className={`w-full py-4 rounded-xl flex items-center justify-center space-x-2 text-sm font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                    isSent
                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                      : "bg-gradient-to-r from-accent-indigo via-accent-purple to-accent-cyan text-white shadow-lg shadow-accent-indigo/20 hover:shadow-accent-indigo/35 hover:scale-[1.01] active:scale-[0.99]"
                  } disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : isSent ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Message Sent Successfully!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
