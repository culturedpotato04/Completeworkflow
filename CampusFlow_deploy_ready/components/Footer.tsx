"use client";

import { GraduationCap } from "lucide-react";

const techBadges = [
  "Next.js",
  "Groq AI",
  "Smart Integrations",
  "Supabase",
  "Twilio",
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto border-t border-[#7997E6]/15 dark:border-[#7997E6]/10 bg-white/50 dark:bg-[#0a0e27]/60 backdrop-blur-md">
      {/* Gradient top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7997E6]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Built With Row */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm font-medium text-[#4a5580] dark:text-[#a0aec0]">
            Built with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {techBadges.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#f8f9fc] dark:bg-[#151a3a] text-[#4a5580] dark:text-[#a0aec0] ring-1 ring-inset ring-[#7997E6]/20 dark:ring-[#7997E6]/15 hover:ring-[#7997E6]/40 transition-all duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <p className="mt-6 text-center text-sm font-medium bg-gradient-to-r from-[#206ABC] to-[#B37AD4] bg-clip-text text-transparent">
          Ship it. Demo it. Own it. 🎓
        </p>

        {/* Copyright */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#8892b0] dark:text-[#64748b]">
          <GraduationCap className="h-3.5 w-3.5" strokeWidth={2} />
          <span>© {year} CampusFlow. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
