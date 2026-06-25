"use client";

import { useEffect, useMemo, useState } from "react";
import { Zap, Trash2, Clock, Activity, Radio } from "lucide-react";
import AutomationLogEntry from "@/components/AutomationLog";
import {
  getAutomations,
  clearAutomations,
  type AutomationEntry,
} from "@/lib/store";

const FILTER_OPTIONS = [
  "All",
  "Deadline",
  "Notice",
  "Study",
  "Attendance",
  "Placement",
  "Groups",
] as const;

type FilterType = (typeof FILTER_OPTIONS)[number];

function matchFilter(workflow: string, filter: FilterType): boolean {
  if (filter === "All") return true;
  const lower = workflow.toLowerCase();
  switch (filter) {
    case "Deadline":
      return lower.includes("deadline") || lower.includes("task");
    case "Notice":
      return lower.includes("notice") || lower.includes("broadcast");
    case "Study":
      return lower.includes("study") || lower.includes("flashcard");
    case "Attendance":
      return lower.includes("attendance") || lower.includes("risk");
    case "Placement":
      return lower.includes("placement") || lower.includes("prep");
    case "Groups":
      return lower.includes("group") || lower.includes("invite");
    default:
      return true;
  }
}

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

export default function AutomationsPage() {
  const [automations, setAutomations] = useState<AutomationEntry[]>([]);
  const [filter, setFilter] = useState<FilterType>("All");
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setNow(Date.now());
      setAutomations(getAutomations());
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  const filtered = useMemo(
    () => automations.filter((a) => matchFilter(a.workflow, filter)),
    [automations, filter]
  );

  const liveCount = automations.filter((a) => a.status === "live").length;
  const demoCount = automations.filter((a) => a.status === "demo").length;
  const lastTriggered =
    automations.length > 0
      ? getRelativeTime(automations[0].timestamp, now || Date.parse(automations[0].timestamp))
      : "—";

  function handleClear() {
    clearAutomations();
    setAutomations([]);
    setShowConfirmClear(false);
  }

  return (
    <main className="min-h-screen bg-[#f8f9fc] dark:bg-[#0a0e27]">
      {/* Header */}
      <section className="border-b border-[#7997E6]/20 bg-white dark:bg-[#0f1433] dark:border-[#7997E6]/10">
        <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#B37AD4] to-[#CAA9F3] text-white shadow-lg">
              <Zap size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-[#0E155E] dark:text-white">
                My Automations
              </h1>
              <p className="text-sm text-[#0E155E]/60 dark:text-white/50">
                Recent Smart Integrations workflow triggers and their execution status.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        {/* Stats Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#7997E6]/20 bg-white p-5 shadow-sm dark:bg-[#0f1433] dark:border-[#7997E6]/10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#7997E6]">
              <Activity size={14} />
              Total Automations
            </div>
            <p className="mt-2 text-4xl font-black text-[#0E155E] dark:text-white">
              {automations.length}
            </p>
          </div>
          <div className="rounded-xl border border-[#7997E6]/20 bg-white p-5 shadow-sm dark:bg-[#0f1433] dark:border-[#7997E6]/10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#7997E6]">
              <Radio size={14} />
              Live / Demo
            </div>
            <p className="mt-2 text-4xl font-black text-[#0E155E] dark:text-white">
              <span className="text-emerald-600">{liveCount}</span>
              <span className="mx-1 text-lg text-[#7997E6]">/</span>
              <span className="text-amber-500">{demoCount}</span>
            </p>
          </div>
          <div className="rounded-xl border border-[#7997E6]/20 bg-white p-5 shadow-sm dark:bg-[#0f1433] dark:border-[#7997E6]/10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#7997E6]">
              <Clock size={14} />
              Last Triggered
            </div>
            <p className="mt-2 text-2xl font-black text-[#0E155E] dark:text-white">
              {lastTriggered}
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-all ${
                filter === opt
                  ? "bg-[#0E155E] text-white shadow-md dark:bg-[#7997E6]"
                  : "bg-white text-[#0E155E]/70 border border-[#7997E6]/20 hover:border-[#7997E6]/50 hover:text-[#0E155E] dark:bg-[#0f1433] dark:text-white/60 dark:border-[#7997E6]/10 dark:hover:border-[#7997E6]/40 dark:hover:text-white"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Automation Log Entries */}
        {filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.map((entry) => (
              <AutomationLogEntry key={entry.id} entry={entry} now={now} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#7997E6]/30 bg-white py-20 dark:bg-[#0f1433] dark:border-[#7997E6]/10">
            <div className="flex size-16 items-center justify-center rounded-full bg-[#CAA9F3]/20 mb-4">
              <Zap size={28} className="text-[#B37AD4]" />
            </div>
            <p className="text-lg font-bold text-[#0E155E] dark:text-white">
              No automations yet
            </p>
            <p className="mt-1 max-w-sm text-center text-sm text-[#0E155E]/60 dark:text-white/50">
              Trigger a workflow from{" "}
              <a
                href="/modules"
                className="font-bold text-[#206ABC] underline hover:text-[#0E155E] dark:hover:text-white"
              >
                Modules
              </a>{" "}
              or the Tasks page to see your automation history here.
            </p>
          </div>
        )}

        {/* Clear Log Button */}
        {automations.length > 0 && (
          <div className="mt-8 flex justify-center">
            {showConfirmClear ? (
              <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-6 py-3 dark:bg-red-900/20 dark:border-red-800/40">
                <p className="text-sm font-medium text-red-700 dark:text-red-300">
                  Clear all {automations.length} automation logs?
                </p>
                <button
                  onClick={handleClear}
                  className="rounded-lg bg-red-600 px-4 py-1.5 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowConfirmClear(false)}
                  className="rounded-lg border border-red-200 px-4 py-1.5 text-sm font-bold text-red-600 transition hover:bg-red-100 dark:border-red-800/40 dark:text-red-300 dark:hover:bg-red-900/40"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirmClear(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#7997E6]/20 bg-white px-6 py-3 text-sm font-bold text-[#0E155E]/60 transition hover:border-red-300 hover:text-red-600 dark:bg-[#0f1433] dark:text-white/50 dark:border-[#7997E6]/10 dark:hover:border-red-800/40 dark:hover:text-red-400"
              >
                <Trash2 size={16} />
                Clear Automation Log
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
