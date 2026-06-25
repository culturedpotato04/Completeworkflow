"use client";

import { ChevronDown, Play, X } from "lucide-react";
import React, { useRef, useEffect, useState } from "react";

type Props = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number }>;
  accentClass: string;
  isActive: boolean;
  onToggle: () => void;
  children: React.ReactNode;
};

export default function ModuleCard({
  title,
  description,
  icon: Icon,
  accentClass,
  isActive,
  onToggle,
  children,
}: Props) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (isActive && contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [isActive, children]);

  return (
    <article
      className={`group relative rounded-2xl border transition-all duration-300 ease-in-out overflow-hidden
        ${
          isActive
            ? `border-[#206ABC] shadow-lg shadow-[#206ABC]/10 bg-white dark:bg-[#0f1433] dark:border-[#7997E6]`
            : `border-[#7997E6]/30 bg-white hover:border-[#7997E6]/60 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#7997E6]/10 dark:bg-[#0f1433] dark:border-[#7997E6]/20 dark:hover:border-[#7997E6]/50`
        }`}
    >
      {/* Active indicator bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 transition-all duration-300 ${
          isActive
            ? "bg-gradient-to-r from-[#206ABC] to-[#B37AD4] opacity-100"
            : "opacity-0"
        }`}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={`flex size-14 items-center justify-center rounded-xl ${accentClass} transition-transform duration-300 ${
              isActive ? "scale-110" : "group-hover:scale-105"
            }`}
          >
            <Icon size={26} />
          </div>
          {isActive && (
            <button
              onClick={onToggle}
              className="flex size-8 items-center justify-center rounded-lg text-[#7997E6] hover:bg-[#7997E6]/10 hover:text-[#0E155E] transition-colors dark:hover:text-white"
              aria-label="Close module"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <h3 className="text-xl font-black text-[#0E155E] dark:text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#0E155E]/70 dark:text-white/60">
          {description}
        </p>

        {/* Expandable content area */}
        <div
          className="transition-all duration-500 ease-in-out"
          style={{
            maxHeight: isActive ? `${contentHeight + 40}px` : "0px",
            opacity: isActive ? 1 : 0,
          }}
        >
          <div ref={contentRef}>
            {isActive && (
              <div className="mt-4 border-t border-[#7997E6]/20 pt-4 dark:border-[#7997E6]/10">
                {children}
                <button
                  onClick={onToggle}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold text-[#7997E6] hover:text-[#0E155E] hover:bg-[#7997E6]/10 transition-colors dark:hover:text-white dark:hover:bg-[#7997E6]/10"
                >
                  <ChevronDown size={14} className="rotate-180" />
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Open button */}
        {!isActive && (
          <button
            type="button"
            onClick={onToggle}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0E155E]/10 px-4 py-3 text-sm font-bold text-[#0E155E] transition-all hover:bg-[#0E155E] hover:text-white hover:border-[#0E155E] dark:border-[#7997E6]/30 dark:text-white dark:hover:bg-[#7997E6] dark:hover:border-[#7997E6]"
          >
            <Play size={16} />
            Open Module
          </button>
        )}
      </div>
    </article>
  );
}
