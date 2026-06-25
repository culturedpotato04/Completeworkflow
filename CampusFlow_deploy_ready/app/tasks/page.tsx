"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ClipboardList,
  ListChecks,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import TaskCard from "@/components/TaskCard";
import {
  getActiveStudent,
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  addAutomation,
  type Task,
} from "@/lib/store";

type FilterKey = "all" | "pending" | "sent" | "demo";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "sent", label: "Sent" },
  { key: "demo", label: "Demo" },
];

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const [now, setNow] = useState(0);
  const [studyPlan, setStudyPlan] = useState<string[]>([]);

  // Form defaults from stored student
  const [defaults, setDefaults] = useState({
    studentName: "Aarav",
    phone: "+919876543210",
  });

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setNow(Date.now());
      setTasks(getTasks());
      const student = getActiveStudent();
      if (student) {
        setDefaults({ studentName: student.name, phone: student.phone });
      }
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  function showToast(type: "success" | "error", message: string) {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      studentName: form.get("studentName") as string,
      phone: form.get("phone") as string,
      subject: form.get("subject") as string,
      taskTitle: form.get("taskTitle") as string,
      deadline: form.get("deadline") as string,
      reminderTime: form.get("reminderTime") as string,
      addToCalendar: form.get("addToCalendar") === "on",
    };

    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setStudyPlan(Array.isArray(data.studyPlan) ? data.studyPlan : []);

      const status: Task["status"] =
        data.automation?.mode === "live" ? "sent" : "demo";

      addTask({
        studentName: payload.studentName,
        phone: payload.phone,
        subject: payload.subject,
        taskTitle: payload.taskTitle,
        deadline: payload.deadline,
        reminderTime: payload.reminderTime,
        addToCalendar: payload.addToCalendar,
        status,
      });

      addAutomation({
        workflow: "Deadline Reminder",
        status: data.automation?.mode === "live" ? "live" : "demo",
        details:
          data.studyPlan?.join(" | ") ||
          data.message ||
          "Task workflow triggered",
      });

      setTasks(getTasks());
      showToast("success", data.message || "Deadline workflow triggered!");
      (e.target as HTMLFormElement).reset();
    } catch {
      showToast("error", "Failed to trigger workflow. Try again.");
      setStudyPlan([]);
    } finally {
      setSubmitting(false);
    }
  }

  function handleDelete(id: string) {
    deleteTask(id);
    setTasks(getTasks());
  }

  function handleUpdate(
    id: string,
    patch: Partial<Omit<Task, "id" | "createdAt">>,
  ) {
    updateTask(id, patch);
    setTasks(getTasks());
    showToast("success", "Task updated.");
  }

  const filteredTasks = (
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter)
  ).sort(
    (a, b) =>
      new Date(a.deadline).getTime() - new Date(b.deadline).getTime(),
  );

  const inputClass =
    "w-full rounded-xl border border-[#7997E6]/40 bg-[#f8f9fc] dark:bg-white/10 dark:border-white/20 dark:text-white px-4 py-3 text-[#0E155E] placeholder:text-[#7997E6]/50 focus:border-[#206ABC] focus:outline-none focus:ring-2 focus:ring-[#206ABC]/30 transition-all";

  return (
    <main className="mx-auto min-h-[80vh] max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl px-5 py-3 shadow-xl transition-all duration-300 ${
            toast.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/80 dark:text-emerald-200"
              : "border border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-900/80 dark:text-red-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          <span className="text-sm font-semibold">{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-2 rounded p-0.5 transition hover:opacity-70"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Header */}
      <section className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#206ABC] to-[#0E155E] text-white shadow-md">
          <ClipboardList size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#0E155E] dark:text-white sm:text-3xl">
            Deadline Manager
          </h1>
          <p className="text-sm text-[#0E155E]/60 dark:text-white/50">
            Add tasks, trigger Smart Integrations reminders, and track statuses
          </p>
        </div>
      </section>

      {/* Add Task Form */}
      <section className="mb-10 rounded-2xl border border-[#7997E6]/30 bg-white/70 p-6 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0e27]/70 sm:p-8">
        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
            Student Name
            <input
              name="studentName"
              defaultValue={defaults.studentName}
              required
              className={inputClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
            WhatsApp Number
            <input
              name="phone"
              defaultValue={defaults.phone}
              required
              className={inputClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
            Subject
            <input
              name="subject"
              placeholder="Operating Systems"
              required
              className={inputClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
            Task Title
            <input
              name="taskTitle"
              placeholder="Submit lab report"
              required
              className={inputClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
            Deadline
            <input
              name="deadline"
              type="datetime-local"
              required
              className={inputClass}
            />
          </label>

          <label className="grid gap-1.5 text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
            Reminder Time
            <input
              name="reminderTime"
              type="datetime-local"
              className={inputClass}
            />
          </label>

          {/* Calendar toggle */}
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#7997E6]/30 bg-[#f8f9fc] px-4 py-3 transition hover:bg-[#7997E6]/10 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10">
            <div className="relative">
              <input
                name="addToCalendar"
                type="checkbox"
                defaultChecked
                className="peer sr-only"
              />
              <div className="h-6 w-11 rounded-full bg-[#7997E6]/30 transition peer-checked:bg-[#206ABC] dark:bg-white/20 dark:peer-checked:bg-[#206ABC]" />
              <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition peer-checked:translate-x-5" />
            </div>
            <span className="text-sm font-bold text-[#0E155E] dark:text-white">
              Add to Google Calendar
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#206ABC] to-[#0E155E] px-6 py-4 font-bold text-white shadow-lg transition hover:opacity-90 disabled:opacity-50 md:col-span-2"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending to Smart Integrations…
              </>
            ) : (
              <>
                <Send size={18} />
                Trigger Smart Integrations Deadline Workflow
              </>
            )}
          </button>
        </form>
      </section>

      {studyPlan.length > 0 && (
        <section className="mb-10 rounded-2xl border border-[#B37AD4]/30 bg-gradient-to-br from-[#B37AD4]/10 via-white to-[#7997E6]/10 p-6 shadow-lg dark:border-[#B37AD4]/20 dark:from-[#B37AD4]/10 dark:via-white/5 dark:to-[#206ABC]/10">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B37AD4] text-white">
              <ListChecks size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#0E155E] dark:text-white">
                Smart Deadline Study Plan
              </h2>
              <p className="text-sm font-semibold text-[#0E155E]/55 dark:text-white/45">
                AI-style plan sent with the Smart Integrations WhatsApp + Calendar payload
              </p>
            </div>
          </div>
          <ol className="grid gap-3 md:grid-cols-3">
            {studyPlan.map((step, index) => (
              <li
                key={step}
                className="rounded-xl border border-[#7997E6]/20 bg-white/80 p-4 text-sm font-semibold leading-relaxed text-[#0E155E]/75 shadow-sm dark:border-white/10 dark:bg-[#0a0e27]/60 dark:text-white/70"
              >
                <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#206ABC]/10 text-xs font-black text-[#206ABC] dark:bg-[#7997E6]/20 dark:text-[#7997E6]">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Task List */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-black text-[#0E155E] dark:text-white">
            Your Tasks
          </h2>
          <div className="flex gap-1.5 rounded-xl bg-[#7997E6]/10 p-1 dark:bg-white/10">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                  filter === f.key
                    ? "bg-white text-[#0E155E] shadow-sm dark:bg-white/20 dark:text-white"
                    : "text-[#0E155E]/50 hover:text-[#0E155E] dark:text-white/40 dark:hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#7997E6]/30 bg-[#7997E6]/5 px-6 py-16 text-center dark:border-white/10 dark:bg-white/5">
            <p className="text-4xl">📝</p>
            <p className="mt-3 max-w-xs text-sm font-bold text-[#0E155E]/50 dark:text-white/40">
              {filter === "all"
                ? "No deadlines yet. Add your first task above!"
                : `No ${filter} tasks found.`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                now={now}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
