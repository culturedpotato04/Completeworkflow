"use client";

import {
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Loader2,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";
import { FormEvent, useState } from "react";
import ModuleCard from "@/components/ModuleCard";
import FlashcardViewer from "@/components/FlashcardViewer";
import { addAutomation } from "@/lib/store";

type Flashcard = { question: string; answer: string };

type ModuleResult = {
  message?: string;
  flashcards?: Flashcard[];
  classesNeeded?: number;
  prepPlan?: string[];
  matches?: string[];
  automation?: { mode: "live" | "demo"; delivered: boolean };
};

async function submitAction(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<ModuleResult> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Action failed");
  return data;
}

export default function ModulesPage() {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [loadingModule, setLoadingModule] = useState<string | null>(null);

  // Result states per module
  const [flashcards, setFlashcards] = useState<Flashcard[] | null>(null);
  const [attendanceResult, setAttendanceResult] = useState<{
    classesNeeded: number;
    current: number;
    required: number;
  } | null>(null);
  const [prepPlan, setPrepPlan] = useState<string[] | null>(null);
  const [prepChecked, setPrepChecked] = useState<boolean[]>([]);
  const [groupResult, setGroupResult] = useState<{
    matches: string[];
  } | null>(null);
  const [resultMessage, setResultMessage] = useState<string | null>(null);

  function handleToggle(id: string) {
    if (activeModule === id) {
      setActiveModule(null);
    } else {
      setActiveModule(id);
      setResultMessage(null);
    }
  }

  async function handleStudySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    setLoadingModule("study");
    setFlashcards(null);
    setResultMessage(null);
    try {
      const data = await submitAction("/api/study", form);
      if (data.flashcards) setFlashcards(data.flashcards);
      setResultMessage(data.message || "Study plan ready!");
      addAutomation({
        workflow: "AI Study Buddy",
        details: data.message || "Generated flashcards from notes",
        status: data.automation?.mode === "live" ? "live" : "demo"
      });
    } catch (err) {
      setResultMessage(
        err instanceof Error ? err.message : "Failed to generate flashcards."
      );
    } finally {
      setLoadingModule(null);
    }
  }

  async function handleAttendanceSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    setLoadingModule("attendance");
    setAttendanceResult(null);
    setResultMessage(null);
    try {
      const data = await submitAction("/api/attendance", form);
      setAttendanceResult({
        classesNeeded: data.classesNeeded ?? 0,
        current: Number(form.currentPercent || 65),
        required: Number(form.requiredPercent || 75),
      });
      setResultMessage(data.message || "Attendance risk analyzed!");
      addAutomation({
        workflow: "Attendance Risk",
        details: data.message || `Classes needed: ${data.classesNeeded}`,
        status: data.automation?.mode === "live" ? "live" : "demo"
      });
    } catch (err) {
      setResultMessage(
        err instanceof Error ? err.message : "Failed to analyze attendance."
      );
    } finally {
      setLoadingModule(null);
    }
  }

  async function handlePlacementSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    setLoadingModule("placement");
    setPrepPlan(null);
    setPrepChecked([]);
    setResultMessage(null);
    try {
      const data = await submitAction("/api/placement", form);
      if (data.prepPlan) {
        setPrepPlan(data.prepPlan);
        setPrepChecked(new Array(data.prepPlan.length).fill(false));
      }
      setResultMessage(data.message || "Prep plan created!");
      addAutomation({
        workflow: "Placement Prep",
        details: data.message || `Prep plan for ${form.company} - ${form.role}`,
        status: data.automation?.mode === "live" ? "live" : "demo"
      });
    } catch (err) {
      setResultMessage(
        err instanceof Error ? err.message : "Failed to create prep plan."
      );
    } finally {
      setLoadingModule(null);
    }
  }

  async function handleGroupsSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    setLoadingModule("groups");
    setGroupResult(null);
    setResultMessage(null);
    try {
      const data = await submitAction("/api/groups", form);
      if (data.matches) setGroupResult({ matches: data.matches });
      setResultMessage(data.message || "Group invites sent!");
      addAutomation({
        workflow: "Study Groups",
        details: data.message || `Group formed for ${form.subject}`,
        status: data.automation?.mode === "live" ? "live" : "demo"
      });
    } catch (err) {
      setResultMessage(
        err instanceof Error ? err.message : "Failed to form study group."
      );
    } finally {
      setLoadingModule(null);
    }
  }

  function getRiskColor(current: number, required: number) {
    const gap = required - current;
    if (gap <= 0) return { text: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/30", label: "On Track" };
    if (gap <= 10) return { text: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-900/30", label: "At Risk" };
    return { text: "text-red-600", bg: "bg-red-50 dark:bg-red-900/30", label: "Critical" };
  }

  const isLoading = (id: string) => loadingModule === id;

  return (
    <main className="min-h-screen bg-[#f8f9fc] dark:bg-[#0a0e27]">
      {/* Header */}
      <section className="border-b border-[#7997E6]/20 bg-white dark:bg-[#0f1433] dark:border-[#7997E6]/10">
        <div className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#206ABC] to-[#0E155E] text-white shadow-lg">
                  <Network size={24} />
                </div>
                <h1 className="text-3xl font-black tracking-tight text-[#0E155E] dark:text-white">
                  Interactive Modules
                </h1>
              </div>
              <p className="max-w-2xl text-base text-[#0E155E]/70 dark:text-white/60">
                Click any module to reveal its live form. Each triggers real API
                endpoints and Smart Integrations webhooks.
              </p>
            </div>
            <span className="rounded-full border border-[#CAA9F3]/40 bg-[#CAA9F3]/20 px-5 py-2 text-sm font-black text-[#B37AD4]">
              Real Endpoints Linked
            </span>
          </div>
        </div>
      </section>

      {/* Module Grid */}
      <section className="mx-auto max-w-6xl px-5 py-10 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {/* ── Card 1: AI Study Buddy ─────────────────────── */}
          <ModuleCard
            id="study"
            title="AI Study Buddy"
            description="Turn your raw notes into AI-generated flashcards and schedule a focused study session via calendar."
            icon={BookOpenCheck}
            accentClass="bg-[#7997E6]/20 text-[#206ABC]"
            isActive={activeModule === "study"}
            onToggle={() => handleToggle("study")}
          >
            <form onSubmit={handleStudySubmit} className="grid gap-3">
              <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                Student Name
                <input
                  type="text"
                  name="studentName"
                  defaultValue="Aarav"
                  placeholder="Student Name"
                  className="rounded-lg border border-[#7997E6]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                Study Notes
                <textarea
                  name="studyNotes"
                  rows={3}
                  placeholder="Paste your notes here..."
                  defaultValue="Operating Systems manage hardware and software resources. Key concepts include process scheduling, memory management, and file systems."
                  className="resize-none rounded-lg border border-[#7997E6]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                />
              </label>
              <button
                type="submit"
                disabled={isLoading("study")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#206ABC] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0E155E] disabled:opacity-60"
              >
                {isLoading("study") ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Generating…
                  </>
                ) : (
                  "Generate & Schedule"
                )}
              </button>
            </form>

            {/* Results */}
            {activeModule === "study" && resultMessage && (
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                {resultMessage}
              </div>
            )}
            {activeModule === "study" && flashcards && (
              <FlashcardViewer flashcards={flashcards} />
            )}
          </ModuleCard>

          {/* ── Card 2: Attendance Risk ────────────────────── */}
          <ModuleCard
            id="attendance"
            title="Attendance Risk"
            description="Enter your current attendance percentage and see how many classes you need to attend, with a risk level indicator."
            icon={ShieldCheck}
            accentClass="bg-[#CAA9F3]/30 text-[#B37AD4]"
            isActive={activeModule === "attendance"}
            onToggle={() => handleToggle("attendance")}
          >
            <form onSubmit={handleAttendanceSubmit} className="grid gap-3">
              <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                Student Name
                <input
                  type="text"
                  name="studentName"
                  defaultValue="Aarav"
                  placeholder="Student Name"
                  className="rounded-lg border border-[#CAA9F3]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#B37AD4] focus:outline-none focus:ring-1 focus:ring-[#B37AD4] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                  Current %
                  <input
                    type="number"
                    name="currentPercent"
                    defaultValue={65}
                    min={0}
                    max={100}
                    className="rounded-lg border border-[#CAA9F3]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#B37AD4] focus:outline-none focus:ring-1 focus:ring-[#B37AD4] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                  Required %
                  <input
                    type="number"
                    name="requiredPercent"
                    defaultValue={75}
                    min={0}
                    max={100}
                    className="rounded-lg border border-[#CAA9F3]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#B37AD4] focus:outline-none focus:ring-1 focus:ring-[#B37AD4] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                  />
                </label>
              </div>
              <button
                type="submit"
                disabled={isLoading("attendance")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B37AD4] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#CAA9F3] hover:text-[#0E155E] disabled:opacity-60"
              >
                {isLoading("attendance") ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Analyzing…
                  </>
                ) : (
                  "Analyze Risk"
                )}
              </button>
            </form>

            {/* Results */}
            {activeModule === "attendance" && attendanceResult && (() => {
              const risk = getRiskColor(
                attendanceResult.current,
                attendanceResult.required
              );
              return (
                <div className={`mt-4 rounded-lg p-4 ${risk.bg}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0E155E]/50 dark:text-white/50">
                      Classes Needed
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${risk.text} bg-white/60 dark:bg-white/10`}
                    >
                      {risk.label}
                    </span>
                  </div>
                  <p className={`text-5xl font-black ${risk.text}`}>
                    {attendanceResult.classesNeeded}
                  </p>
                  <p className="mt-2 text-xs text-[#0E155E]/60 dark:text-white/50">
                    From {attendanceResult.current}% → {attendanceResult.required}%
                    target
                  </p>
                </div>
              );
            })()}
            {activeModule === "attendance" && resultMessage && !attendanceResult && (
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                {resultMessage}
              </div>
            )}
          </ModuleCard>

          {/* ── Card 3: Placement Prep ─────────────────────── */}
          <ModuleCard
            id="placement"
            title="Placement Prep"
            description="Generate a 3-step prep plan for any company and role. Track your progress and schedule practice blocks."
            icon={BriefcaseBusiness}
            accentClass="bg-[#7997E6]/20 text-[#0E155E] dark:text-[#7997E6]"
            isActive={activeModule === "placement"}
            onToggle={() => handleToggle("placement")}
          >
            <form onSubmit={handlePlacementSubmit} className="grid gap-3">
              <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                Target Company
                <input
                  type="text"
                  name="company"
                  defaultValue="Google"
                  placeholder="Target Company"
                  className="rounded-lg border border-[#7997E6]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                Target Role
                <input
                  type="text"
                  name="role"
                  defaultValue="Frontend Engineer"
                  placeholder="Target Role"
                  className="rounded-lg border border-[#7997E6]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                />
              </label>
              <button
                type="submit"
                disabled={isLoading("placement")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E155E] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#206ABC] disabled:opacity-60"
              >
                {isLoading("placement") ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Creating Plan…
                  </>
                ) : (
                  "Generate Plan"
                )}
              </button>
            </form>

            {/* Results */}
            {activeModule === "placement" && prepPlan && (
              <div className="mt-4 rounded-lg border border-[#7997E6]/20 bg-[#f8f9fc] p-4 dark:bg-[#0a0e27] dark:border-[#7997E6]/10">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#206ABC]">
                  3-Step Prep Plan
                </p>
                <ol className="space-y-2.5">
                  {prepPlan.map((step, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={prepChecked[i] || false}
                          onChange={() => {
                            setPrepChecked((prev) => {
                              const next = [...prev];
                              next[i] = !next[i];
                              return next;
                            });
                          }}
                          className="size-5 rounded accent-[#206ABC] cursor-pointer"
                        />
                        <span
                          className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${
                            prepChecked[i]
                              ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40"
                              : "bg-[#206ABC]/10 text-[#206ABC]"
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span
                          className={`text-sm font-medium transition-all ${
                            prepChecked[i]
                              ? "text-[#0E155E]/40 line-through dark:text-white/30"
                              : "text-[#0E155E] dark:text-white"
                          }`}
                        >
                          {step}
                        </span>
                      </label>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {activeModule === "placement" && resultMessage && (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                {resultMessage}
              </div>
            )}
          </ModuleCard>

          {/* ── Card 4: Study Groups ───────────────────────── */}
          <ModuleCard
            id="groups"
            title="Study Groups"
            description="Match students by subject and send group invites plus calendar events for collaborative study sessions."
            icon={Users}
            accentClass="bg-[#CAA9F3]/30 text-[#B37AD4]"
            isActive={activeModule === "groups"}
            onToggle={() => handleToggle("groups")}
          >
            <form onSubmit={handleGroupsSubmit} className="grid gap-3">
              <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                Subject
                <input
                  type="text"
                  name="subject"
                  defaultValue="Data Structures"
                  placeholder="Subject"
                  className="rounded-lg border border-[#CAA9F3]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#B37AD4] focus:outline-none focus:ring-1 focus:ring-[#B37AD4] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#0E155E]/70 dark:text-white/60">
                Emails (comma separated)
                <input
                  type="text"
                  name="emails"
                  defaultValue="aarav@demo.com, meera@demo.com"
                  placeholder="student1@email.com, student2@email.com"
                  className="rounded-lg border border-[#CAA9F3]/40 bg-[#f8f9fc] px-3 py-2.5 text-sm text-[#0E155E] focus:border-[#B37AD4] focus:outline-none focus:ring-1 focus:ring-[#B37AD4] dark:bg-[#0a0e27] dark:text-white dark:border-[#7997E6]/20"
                />
              </label>
              <button
                type="submit"
                disabled={isLoading("groups")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E155E] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#B37AD4] disabled:opacity-60"
              >
                {isLoading("groups") ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Inviting…
                  </>
                ) : (
                  "Send Invites"
                )}
              </button>
            </form>

            {/* Results */}
            {activeModule === "groups" && groupResult && (
              <div className="mt-4 rounded-lg border border-[#CAA9F3]/20 bg-[#CAA9F3]/10 p-4 dark:bg-[#B37AD4]/10 dark:border-[#B37AD4]/20">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#B37AD4]">
                  Matched Students
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {groupResult.matches.map((name) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#0E155E] shadow-sm dark:bg-[#0f1433] dark:text-white"
                    >
                      <span className="flex size-5 items-center justify-center rounded-full bg-[#B37AD4]/20 text-[10px] font-black text-[#B37AD4]">
                        {name[0]}
                      </span>
                      {name}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={16} />
                  Invites sent successfully
                </div>
              </div>
            )}
            {activeModule === "groups" && resultMessage && !groupResult && (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                {resultMessage}
              </div>
            )}
          </ModuleCard>
        </div>
      </section>
    </main>
  );
}
