"use client";

import { CheckCircle2 } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";

type Props = {
  summary: string[];
  status: "live" | "demo" | "loading";
};

export default function NoticePanel({ summary, status }: Props) {
  if (status === "loading") {
    return (
      <div className="space-y-4">
        <StatusBadge status="loading" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-xl border border-[#7997E6]/15 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5"
            >
              <div className="mt-0.5 h-5 w-5 flex-shrink-0 animate-pulse rounded-full bg-[#7997E6]/20" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-full animate-pulse rounded bg-[#7997E6]/15" />
                <div className="h-3 w-3/4 animate-pulse rounded bg-[#7997E6]/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <StatusBadge status={status} />
      <div className="space-y-3">
        {summary.map((bullet, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-xl border-l-4 border-[#206ABC] bg-white/80 p-4 shadow-sm transition-all duration-500 dark:border-[#7997E6] dark:bg-white/5"
            style={{
              animation: `fadeSlideIn 0.4s ease-out ${i * 0.12}s both`,
            }}
          >
            <CheckCircle2
              className="mt-0.5 flex-shrink-0 text-[#206ABC] dark:text-[#7997E6]"
              size={18}
            />
            <p className="text-sm leading-relaxed text-[#0E155E] dark:text-white/80">
              {bullet}
            </p>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
