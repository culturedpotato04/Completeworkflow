"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Megaphone, Send, Loader2 } from "lucide-react";
import NoticePanel from "@/components/NoticePanel";
import StatusBadge from "@/components/StatusBadge";
import { getAutomations, addAutomation, type AutomationEntry } from "@/lib/store";

export default function NoticesPage() {
  const [summary, setSummary] = useState<string[]>([]);
  const [panelStatus, setPanelStatus] = useState<"live" | "demo" | "loading">(
    "demo",
  );
  const [submitting, setSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [automations, setAutomations] = useState<AutomationEntry[]>([]);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setNow(Date.now());
      setAutomations(getAutomations());
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  const previousNotices = automations
    .filter((a) => a.workflow.toLowerCase().includes("notice"))
    .reverse()
    .slice(0, 3);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setPanelStatus("loading");
    setSummary([]);
    setResponseMessage("");

    const form = new FormData(e.currentTarget);
    const payload = {
      noticeText: form.get("noticeText") as string,
      eventTitle: form.get("eventTitle") as string,
      eventDate: form.get("eventDate") as string,
      phoneList: form.get("phoneList") as string,
    };

    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      const mode = data.automation?.mode === "live" ? "live" : "demo";

      setSummary(
        Array.isArray(data.summary)
          ? data.summary
          : [
              "Important deadline or event date detected.",
              "Students should complete the required action on time.",
              "CampusFlow can broadcast this summary and add it to Calendar.",
            ],
      );
      setPanelStatus(mode);
      setResponseMessage(data.message || "Notice processed.");

      addAutomation({
        workflow: "Notice Broadcast",
        status: mode,
        details: data.message || "Notice summarized and broadcast triggered",
      });
      setAutomations(getAutomations());
    } catch {
      setPanelStatus("demo");
      setSummary(["An error occurred while processing the notice."]);
      setResponseMessage("Request failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function relativeTime(iso: string): string {
    const diff = (now || Date.parse(iso)) - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  }

  const inputClass =
    "w-full rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] dark:bg-white/10 dark:border-white/20 dark:text-white px-4 py-3 text-[#0E155E] placeholder:text-[#7997E6]/50 focus:border-[#206ABC] focus:outline-none focus:ring-2 focus:ring-[#206ABC]/30 transition-all";

  return (
    <main className="mx-auto min-h-[80vh] max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#B37AD4] to-[#CAA9F3] text-white shadow-md">
          <Megaphone size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#0E155E] dark:text-white sm:text-3xl">
            Notice Summarizer
          </h1>
          <p className="text-sm text-[#0E155E]/60 dark:text-white/50">
            Paste a notice, let AI summarize, and broadcast via WhatsApp
          </p>
        </div>
      </section>

      {/* Two column layout */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Input Section */}
        <section className="rounded-2xl border border-[#7997E6]/30 bg-white/70 p-6 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0e27]/70 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
              Notice Text
              <textarea
                name="noticeText"
                rows={8}
                required
                placeholder={"All third year students must complete exam registration before Friday 5 PM. Bring college ID cards for verification. Late submissions need approval from the HOD."}
                className={`${inputClass} resize-y leading-relaxed`}
              />
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                Event Title
                <input
                  name="eventTitle"
                  placeholder="Exam Registration Deadline"
                  className={inputClass}
                />
              </label>

              <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                Event Date
                <input name="eventDate" type="date" className={inputClass} />
              </label>
            </div>

            <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
              Broadcast Phones (comma separated)
              <input
                name="phoneList"
                placeholder="+919876543210, +919123456789"
                className={inputClass}
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B37AD4] to-[#CAA9F3] px-6 py-4 font-bold text-[#0E155E] shadow-lg transition hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  AI is summarizing…
                </>
              ) : (
                <>
                  <Send size={18} />
                  Groq AI Summarize &amp; Broadcast
                </>
              )}
            </button>
          </form>
        </section>

        {/* Results Section */}
        <section className="space-y-6">
          <div className="rounded-2xl border border-[#7997E6]/30 bg-gradient-to-br from-[#f8f9fc] to-white p-6 shadow-sm dark:border-white/10 dark:from-[#0a0e27]/50 dark:to-[#0a0e27]/30 sm:p-8">
            <h2 className="mb-5 text-lg font-black text-[#0E155E] dark:text-white">
              AI Summary
            </h2>

            {summary.length > 0 || panelStatus === "loading" ? (
              <NoticePanel summary={summary} status={panelStatus} />
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#7997E6]/30 bg-[#7997E6]/5 px-6 py-12 text-center dark:border-white/10 dark:bg-white/5">
                <Megaphone
                  size={32}
                  className="text-[#7997E6]/30 dark:text-white/20"
                />
                <p className="mt-3 text-sm font-semibold text-[#0E155E]/40 dark:text-white/30">
                  Submit a notice to see the AI summary here
                </p>
              </div>
            )}

            {responseMessage && (
              <p className="mt-4 text-sm font-semibold text-[#0E155E]/60 dark:text-white/50">
                {responseMessage}
              </p>
            )}
          </div>

          {/* Previous Summaries */}
          {previousNotices.length > 0 && (
            <div className="rounded-2xl border border-[#7997E6]/20 bg-white/50 p-6 dark:border-white/10 dark:bg-white/5">
              <h3 className="mb-4 text-sm font-black uppercase tracking-wider text-[#7997E6] dark:text-[#7997E6]/70">
                Previous Summaries
              </h3>
              <div className="space-y-2">
                {previousNotices.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between rounded-xl border border-[#7997E6]/15 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#0E155E] dark:text-white">
                        {entry.workflow}
                      </p>
                      <p className="mt-0.5 text-xs text-[#0E155E]/50 dark:text-white/40">
                        {relativeTime(entry.timestamp)}
                        {entry.details && ` · ${entry.details}`}
                      </p>
                    </div>
                    <StatusBadge status={entry.status} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
