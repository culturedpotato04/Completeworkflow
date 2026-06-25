"use client";

import { ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import StatusBadge from "@/components/StatusBadge";
import type { AutomationEntry } from "@/lib/store";

type Props = {
  entry: AutomationEntry;
  now: number;
};

function getRelativeTime(isoString: string, now: number): string {
  const then = new Date(isoString).getTime();
  const diffMs = now - then;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 10) return "just now";
  if (diffSec < 60) return `${diffSec}s ago`;
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHr < 24) return `${diffHr} hour${diffHr !== 1 ? "s" : ""} ago`;
  return `${diffDay} day${diffDay !== 1 ? "s" : ""} ago`;
}

export default function AutomationLogEntry({ entry, now }: Props) {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (expanded && contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [expanded]);

  const borderColor =
    entry.status === "live"
      ? "border-l-emerald-500"
      : "border-l-amber-500";

  return (
    <div
      className={`rounded-xl border border-l-4 ${borderColor} border-[#7997E6]/20 bg-white transition-all duration-200 hover:shadow-md dark:bg-[#0f1433] dark:border-[#7997E6]/10`}
    >
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
      >
        {/* Chevron */}
        <ChevronRight
          size={16}
          className={`shrink-0 text-[#7997E6] transition-transform duration-200 ${
            expanded ? "rotate-90" : ""
          }`}
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-[#0E155E] dark:text-white truncate">
              {entry.workflow}
            </span>
            <StatusBadge status={entry.status} />
          </div>
          <p className="mt-0.5 text-xs text-[#0E155E]/60 dark:text-white/50 truncate">
            {entry.details}
          </p>
        </div>

        {/* Timestamp */}
        <span className="shrink-0 text-xs font-medium text-[#7997E6] dark:text-[#CAA9F3]">
          {getRelativeTime(entry.timestamp, now || Date.parse(entry.timestamp))}
        </span>
      </button>

      {/* Expandable payload */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: expanded ? `${contentHeight + 16}px` : "0px",
          opacity: expanded ? 1 : 0,
        }}
      >
        <div ref={contentRef} className="px-4 pb-4">
          <div className="rounded-lg bg-[#0E155E] p-4 dark:bg-black/40">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#CAA9F3]">
              Details
            </p>
            <pre className="overflow-x-auto text-xs leading-relaxed text-[#7997E6] font-mono whitespace-pre-wrap">
              {entry.details || "No additional details provided."}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
