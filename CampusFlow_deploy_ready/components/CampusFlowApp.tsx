"use client";

import {
  Bell,
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Megaphone,
  Network,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";

type ApiState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

const activity = [
  "Webhook payload formatted securely",
  "AI summarizer connected",
  "Google Calendar format mapped",
  "WhatsApp template ready",
];

function initialState(): ApiState {
  return { status: "idle", message: "Ready for live execution." };
}

async function submitAction(endpoint: string, payload: Record<string, unknown>) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Action failed");
  }
  return data;
}

export default function CampusFlowApp() {
  const [apiState, setApiState] = useState<ApiState>(initialState);
  const [noticeSummary, setNoticeSummary] = useState<string[]>([
    "Exam registration closes Friday at 5 PM.",
    "Students must carry ID cards for verification.",
    "Late submissions require HOD approval.",
  ]);

  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [flashcards, setFlashcards] = useState<{question: string, answer: string}[] | null>(null);

  const today = useMemo(
    () =>
      new Intl.DateTimeFormat("en-IN", {
        weekday: "short",
        day: "2-digit",
        month: "short",
      }).format(new Date()),
    [],
  );

  async function handleGenericSubmit(event: FormEvent<HTMLFormElement>, endpoint: string, loadingMessage: string, successMessage: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setApiState({ status: "loading", message: loadingMessage });
    try {
      const data = await submitAction(endpoint, Object.fromEntries(form));
      
      // Special handling for flashcards
      if (data.flashcards) {
        setFlashcards(data.flashcards);
      }

      setApiState({
        status: "success",
        message: data.message || successMessage,
      });
    } catch (error) {
      setApiState({
        status: "error",
        message: error instanceof Error ? error.message : "Automation failed.",
      });
    }
  }

  async function handleNotice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setApiState({ status: "loading", message: "AI is summarizing notice..." });
    try {
      const data = await submitAction("/api/notices", Object.fromEntries(form));
      setNoticeSummary(data.summary || noticeSummary);
      setApiState({
        status: "success",
        message: data.message || "Notice broadcast queued to Smart Integrations.",
      });
    } catch (error) {
      setApiState({
        status: "error",
        message: error instanceof Error ? error.message : "Could not send notice.",
      });
    }
  }

  const modules = [
    {
      id: "study",
      title: "AI Study Buddy",
      text: "Turn notes into flashcards and schedule a focused study block.",
      icon: BookOpenCheck,
      accent: "bg-[#7997E6]/20 text-[#206ABC]",
      renderForm: () => (
        <form onSubmit={(e) => handleGenericSubmit(e, "/api/study", "Generating flashcards...", "Study plan ready!")} className="mt-4 grid gap-3 text-left">
           <input type="text" name="studentName" defaultValue="Aarav" placeholder="Student Name" className="rounded border border-[#7997E6] px-2 py-2 text-sm" />
           <textarea name="studyNotes" rows={2} placeholder="Paste notes here..." defaultValue="Operating Systems manage hardware and software resources." className="rounded border border-[#7997E6] px-2 py-2 text-sm resize-none" />
           <button type="submit" className="w-full rounded bg-[#206ABC] py-2 text-sm font-bold text-white transition hover:bg-[#0E155E]">Generate & Schedule</button>
        </form>
      )
    },
    {
      id: "attendance",
      title: "Attendance Risk",
      text: "Enter attendance, see classes needed, and send a weekly alert.",
      icon: ShieldCheck,
      accent: "bg-[#CAA9F3]/30 text-[#B37AD4]",
      renderForm: () => (
        <form onSubmit={(e) => handleGenericSubmit(e, "/api/attendance", "Calculating risk...", "Attendance alert sent!")} className="mt-4 grid gap-3 text-left">
           <div className="grid grid-cols-2 gap-2">
             <input type="number" name="currentPercent" defaultValue={65} placeholder="Current %" className="rounded border border-[#CAA9F3] px-2 py-2 text-sm" />
             <input type="number" name="requiredPercent" defaultValue={75} placeholder="Target %" className="rounded border border-[#CAA9F3] px-2 py-2 text-sm" />
           </div>
           <button type="submit" className="w-full rounded bg-[#B37AD4] py-2 text-sm font-bold text-white transition hover:bg-[#CAA9F3] hover:text-[#0E155E]">Analyze Risk</button>
        </form>
      )
    },
    {
      id: "placement",
      title: "Placement Prep",
      text: "Track companies, generate prep plans, and schedule practice blocks.",
      icon: BriefcaseBusiness,
      accent: "bg-[#7997E6]/20 text-[#0E155E]",
      renderForm: () => (
        <form onSubmit={(e) => handleGenericSubmit(e, "/api/placement", "Creating prep plan...", "Placement prep queued!")} className="mt-4 grid gap-3 text-left">
           <input type="text" name="company" defaultValue="Google" placeholder="Target Company" className="rounded border border-[#7997E6] px-2 py-2 text-sm" />
           <input type="text" name="role" defaultValue="Frontend Engineer" placeholder="Target Role" className="rounded border border-[#7997E6] px-2 py-2 text-sm" />
           <button type="submit" className="w-full rounded bg-[#0E155E] py-2 text-sm font-bold text-white transition hover:bg-[#206ABC]">Generate Plan</button>
        </form>
      )
    },
    {
      id: "groups",
      title: "Study Groups",
      text: "Match students by subject and send group invites plus Calendar events.",
      icon: Users,
      accent: "bg-[#CAA9F3]/30 text-[#0E155E]",
      renderForm: () => (
        <form onSubmit={(e) => handleGenericSubmit(e, "/api/groups", "Inviting group...", "Group invites sent!")} className="mt-4 grid gap-3 text-left">
           <input type="text" name="subject" defaultValue="Data Structures" placeholder="Subject" className="rounded border border-[#CAA9F3] px-2 py-2 text-sm" />
           <input type="text" name="emails" defaultValue="aarav@demo.com, meera@demo.com" placeholder="Invite Emails (comma separated)" className="rounded border border-[#CAA9F3] px-2 py-2 text-sm" />
           <button type="submit" className="w-full rounded bg-[#0E155E] py-2 text-sm font-bold text-white transition hover:bg-[#B37AD4]">Send Invites</button>
        </form>
      )
    },
  ];

  return (
    <main className="min-h-screen bg-[#f8f9fc] text-[#0E155E] selection:bg-[#CAA9F3] selection:text-[#0E155E]">
      <section className="border-b border-[#7997E6]/30 bg-white">
        <div className="mx-auto grid min-h-[90vh] max-w-7xl grid-cols-1 gap-8 px-5 py-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="flex flex-col justify-between gap-8">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#206ABC] to-[#0E155E] text-white shadow-lg">
                  <GraduationCap size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#7997E6]">
                    CampusFlow
                  </p>
                  <h1 className="text-2xl font-black tracking-tight text-[#0E155E]">
                    Student automation desk
                  </h1>
                </div>
              </div>
              <div className="rounded-lg border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-2 text-sm font-bold text-[#206ABC]">
                {today}
              </div>
            </header>

            <div className="max-w-2xl">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#CAA9F3]/20 px-4 py-2 text-sm font-bold text-[#B37AD4]">
                <CheckCircle2 size={17} aria-hidden="true" />
                Live API & Webhook Integration Active
              </p>
              <h2 className="text-5xl font-black leading-[1.05] tracking-tight text-[#0E155E] md:text-7xl">
                One place to <span className="bg-gradient-to-r from-[#B37AD4] to-[#206ABC] bg-clip-text text-transparent">remember</span> college life.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#0E155E]/80">
                Register a student, add a deadline, paste a notice, or launch
                any module. The app collects details, calls Groq AI when needed, triggers your Smart Integrations webhooks, and shows live WhatsApp and Calendar proof.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Pending tasks", "08"],
                ["Today events", "03"],
                ["Automations", "Live"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#7997E6]/30 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <p className="text-sm font-bold text-[#7997E6]">
                    {label}
                  </p>
                  <p className="mt-2 text-3xl font-black text-[#0E155E]">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#CAA9F3]/20 to-[#7997E6]/20 rounded-full blur-3xl -z-10"></div>
            <div className="w-full rounded-2xl border border-[#7997E6]/30 bg-white/50 p-4 shadow-[0_20px_80px_rgba(14,21,94,0.08)] backdrop-blur-sm">
              <Image
                src="/campusflow-automation.svg"
                alt="CampusFlow automation path from student input to AI, Smart Integrations, WhatsApp, and Google Calendar"
                width={900}
                height={640}
                priority
                className="h-auto w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-[#7997E6]/30 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-[#CAA9F3]/20 p-2 text-[#B37AD4]">
                <ClipboardList size={24} aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-black text-[#0E155E]">Add a deadline</h2>
            </div>
            <form onSubmit={(e) => handleGenericSubmit(e, "/api/tasks", "Sending deadline to Smart Integrations...", "Deadline workflow triggered!")} className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
                Student name
                <input
                  name="studentName"
                  defaultValue="Aarav"
                  className="rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
                WhatsApp number
                <input
                  name="phone"
                  defaultValue="+919876543210"
                  className="rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
                Subject
                <input
                  name="subject"
                  defaultValue="Operating Systems"
                  className="rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
                Deadline
                <input
                  name="deadline"
                  type="datetime-local"
                  className="rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
                Reminder time
                <input
                  name="reminderTime"
                  type="datetime-local"
                  className="rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
                />
              </label>
              <label className="flex items-center gap-3 rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-sm font-bold text-[#0E155E]">
                <input name="addToCalendar" type="checkbox" defaultChecked className="size-5 accent-[#206ABC]" />
                Add to Google Calendar
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#206ABC] to-[#0E155E] px-6 py-4 font-bold text-white shadow-lg transition hover:opacity-90 md:col-span-2"
              >
                <Send size={18} aria-hidden="true" />
                Trigger Smart Integrations Deadline Workflow
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-[#0E155E] bg-[#0E155E] p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#206ABC] rounded-full mix-blend-screen filter blur-3xl opacity-30"></div>
            <div className="mb-6 flex items-center gap-3 relative z-10">
              <Network size={24} className="text-[#CAA9F3]" aria-hidden="true" />
              <h2 className="text-2xl font-black">Automation Status Log</h2>
            </div>
            <div className="rounded-xl bg-white/10 p-5 backdrop-blur-md relative z-10 border border-white/10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#CAA9F3]">
                Live Webhook Status
              </p>
              <p className="mt-2 text-xl font-bold leading-snug">
                {apiState.status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-yellow-400 animate-pulse"></span>
                    {apiState.message}
                  </span>
                ) : apiState.status === "error" ? (
                  <span className="flex items-center gap-2 text-red-400">
                    <span className="size-2 rounded-full bg-red-500"></span>
                    {apiState.message}
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-[#7997E6]">
                    <span className="size-2 rounded-full bg-green-400"></span>
                    {apiState.message}
                  </span>
                )}
              </p>
            </div>
            <div className="mt-6 grid gap-4 relative z-10">
              {activity.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2">
                  <CheckCircle2
                    className="shrink-0 text-[#206ABC]"
                    size={18}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-[#0E155E]">
              Interactive Modules
            </h2>
            <p className="mt-2 max-w-2xl text-lg text-[#0E155E]/70">
              Click any module to reveal its live form. Submitting will trigger the actual Smart Integrations webhook and AI pipeline for that specific case.
            </p>
          </div>
          <span className="rounded-full bg-[#CAA9F3]/20 px-5 py-2 text-sm font-black text-[#B37AD4] border border-[#CAA9F3]/40">
            Real Endpoints Linked
          </span>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => {
            const Icon = module.icon;
            const isActive = activeModule === module.id;
            return (
              <article
                key={module.id}
                className={`rounded-2xl border transition-all duration-300 ${isActive ? 'border-[#206ABC] shadow-md bg-[#f8f9fc]' : 'border-[#7997E6]/30 bg-white hover:border-[#7997E6]'} p-6`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`flex size-14 items-center justify-center rounded-xl ${module.accent}`}
                  >
                    <Icon size={26} aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-xl font-black text-[#0E155E]">{module.title}</h3>
                <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-[#0E155E]/70">
                  {module.text}
                </p>
                
                {isActive ? (
                  <div className="mt-4 border-t border-[#7997E6]/20 pt-4 animate-in fade-in slide-in-from-top-2">
                    {module.renderForm()}
                    <button onClick={() => setActiveModule(null)} className="mt-3 w-full text-xs font-bold text-[#7997E6] hover:text-[#0E155E]">Cancel</button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveModule(module.id)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0E155E]/10 px-4 py-3 text-sm font-bold text-[#0E155E] transition hover:bg-[#0E155E]/5"
                  >
                    <Bell size={17} aria-hidden="true" />
                    Open Module Form
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 border-t border-[#7997E6]/20">
        <div className="rounded-2xl border border-[#7997E6]/30 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-[#206ABC]/10 p-2 text-[#206ABC]">
              <Megaphone size={24} aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-black text-[#0E155E]">Summarize notice (AI)</h2>
          </div>
          <form onSubmit={handleNotice} className="grid gap-5">
            <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
              Notice text
              <textarea
                name="noticeText"
                rows={6}
                defaultValue="All third year students must complete exam registration before Friday 5 PM. Bring college ID cards for verification. Late submissions need approval from the HOD."
                className="resize-y rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 leading-relaxed text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
              />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
                Event title
                <input
                  name="eventTitle"
                  defaultValue="Exam registration"
                  className="rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-[#0E155E]/80">
                Broadcast phones
                <input
                  name="phoneList"
                  defaultValue="+919876543210"
                  className="rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] px-4 py-3 text-[#0E155E] focus:border-[#206ABC] focus:outline-none focus:ring-1 focus:ring-[#206ABC]"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B37AD4] to-[#CAA9F3] px-6 py-4 font-bold text-[#0E155E] shadow-lg transition hover:opacity-90"
            >
              <Send size={18} aria-hidden="true" />
              Groq AI Summarize & Broadcast
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-[#7997E6]/30 bg-[#f8f9fc] p-6 shadow-inner">
          <h2 className="text-2xl font-black text-[#0E155E]">Live Results Viewer</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#7997E6]/20 bg-white p-5 shadow-sm">
              <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-[#B37AD4]">
                Notice Output (Groq)
              </p>
              <ul className="space-y-3">
                {noticeSummary.map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-[#0E155E]">
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-[#206ABC]"
                      size={18}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#7997E6]/20 bg-white p-5 shadow-sm">
              <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-[#206ABC]">
                Study Flashcards (Groq)
              </p>
              {flashcards ? (
                <div className="grid gap-3">
                  {flashcards.map((fc, i) => (
                    <div key={i} className="rounded border border-[#7997E6]/30 p-2 text-sm">
                      <span className="font-bold text-[#B37AD4]">Q:</span> {fc.question}<br/>
                      <span className="font-bold text-[#206ABC]">A:</span> {fc.answer}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm italic text-[#7997E6]">Submit the Study Buddy form to generate flashcards from notes.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
