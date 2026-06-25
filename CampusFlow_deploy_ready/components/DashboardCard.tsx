"use client";

import React from "react";

type Props = {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  gradient?: string;
};

export default function DashboardCard({
  label,
  value,
  icon,
  gradient = "from-[#206ABC]/5 to-[#7997E6]/10",
}: Props) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#7997E6]/20 bg-gradient-to-br ${gradient} p-6 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg dark:border-white/10 dark:from-white/5 dark:to-white/[0.02]`}
    >
      <div className="absolute right-4 top-4 text-[#7997E6]/40 transition-colors group-hover:text-[#206ABC]/60 dark:text-white/20 dark:group-hover:text-[#7997E6]/50">
        {icon}
      </div>
      <p className="text-4xl font-black text-[#0E155E] dark:text-white">
        {value}
      </p>
      <p className="mt-1 text-sm font-semibold text-[#0E155E]/60 dark:text-white/50">
        {label}
      </p>
    </div>
  );
}
