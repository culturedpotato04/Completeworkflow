"use client";

import { CalendarClock, Check, Edit3, Save, Trash2, X } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import type { Task } from "@/lib/store";
import { useState } from "react";

type Props = {
  task: Task;
  now: number;
  onDelete: (id: string) => void;
  onUpdate: (
    id: string,
    patch: Partial<Omit<Task, "id" | "createdAt">>,
  ) => void;
};

function formatDeadline(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function getUrgencyColor(deadline: string, now: number): string {
  const diff = new Date(deadline).getTime() - now;
  const hours = diff / (1000 * 60 * 60);
  if (hours < 0) return "bg-gray-400";
  if (hours < 24) return "bg-red-500";
  if (hours < 72) return "bg-amber-400";
  return "bg-emerald-500";
}

function toDateTimeLocal(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function TaskCard({ task, now, onDelete, onUpdate }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    studentName: task.studentName,
    phone: task.phone,
    subject: task.subject,
    taskTitle: task.taskTitle,
    deadline: toDateTimeLocal(task.deadline),
    reminderTime: toDateTimeLocal(task.reminderTime),
    addToCalendar: task.addToCalendar,
    status: task.status,
  });

  function handleDelete() {
    if (confirming) {
      onDelete(task.id);
    } else {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
    }
  }

  function resetDraft() {
    setDraft({
      studentName: task.studentName,
      phone: task.phone,
      subject: task.subject,
      taskTitle: task.taskTitle,
      deadline: toDateTimeLocal(task.deadline),
      reminderTime: toDateTimeLocal(task.reminderTime),
      addToCalendar: task.addToCalendar,
      status: task.status,
    });
  }

  function saveDraft() {
    onUpdate(task.id, {
      ...draft,
      deadline: draft.deadline,
      reminderTime: draft.reminderTime,
    });
    setEditing(false);
  }

  const inputClass =
    "w-full rounded-lg border border-[#7997E6]/35 bg-[#f8f9fc] px-3 py-2 text-sm font-semibold text-[#0E155E] outline-none transition focus:border-[#206ABC] focus:ring-2 focus:ring-[#206ABC]/20 dark:border-white/15 dark:bg-white/10 dark:text-white";

  return (
    <div className="group relative flex overflow-hidden rounded-xl border border-[#7997E6]/20 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#0a0e27]/60">
      <div
        className={`w-1.5 flex-shrink-0 ${getUrgencyColor(
          task.deadline,
          now || Date.parse(task.createdAt),
        )}`}
      />

      <div className="flex-1 p-4">
        {editing ? (
          <div className="grid gap-3 md:grid-cols-2">
            <label className="grid gap-1 text-xs font-black uppercase tracking-wide text-[#0E155E]/50 dark:text-white/40">
              Title
              <input
                value={draft.taskTitle}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    taskTitle: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-xs font-black uppercase tracking-wide text-[#0E155E]/50 dark:text-white/40">
              Subject
              <input
                value={draft.subject}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    subject: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-xs font-black uppercase tracking-wide text-[#0E155E]/50 dark:text-white/40">
              Student
              <input
                value={draft.studentName}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    studentName: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-xs font-black uppercase tracking-wide text-[#0E155E]/50 dark:text-white/40">
              WhatsApp
              <input
                value={draft.phone}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    phone: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-xs font-black uppercase tracking-wide text-[#0E155E]/50 dark:text-white/40">
              Deadline
              <input
                type="datetime-local"
                value={draft.deadline}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    deadline: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </label>
            <label className="grid gap-1 text-xs font-black uppercase tracking-wide text-[#0E155E]/50 dark:text-white/40">
              Reminder
              <input
                type="datetime-local"
                value={draft.reminderTime}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    reminderTime: event.target.value,
                  }))
                }
                className={inputClass}
              />
            </label>
            <label className="flex items-center gap-3 rounded-lg border border-[#7997E6]/20 bg-[#7997E6]/5 px-3 py-2 text-sm font-bold text-[#0E155E] dark:border-white/10 dark:bg-white/5 dark:text-white">
              <input
                type="checkbox"
                checked={draft.addToCalendar}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    addToCalendar: event.target.checked,
                  }))
                }
                className="size-4 accent-[#206ABC]"
              />
              Add to Calendar
            </label>
            <label className="grid gap-1 text-xs font-black uppercase tracking-wide text-[#0E155E]/50 dark:text-white/40">
              Status
              <select
                value={draft.status}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    status: event.target.value as Task["status"],
                  }))
                }
                className={inputClass}
              >
                <option value="pending">Pending</option>
                <option value="sent">Sent</option>
                <option value="demo">Demo</option>
              </select>
            </label>
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <button
                type="button"
                onClick={saveDraft}
                className="inline-flex items-center gap-2 rounded-lg bg-[#206ABC] px-4 py-2 text-sm font-black text-white transition hover:bg-[#0E155E]"
              >
                <Save size={15} />
                Save
              </button>
              <button
                type="button"
                onClick={() => {
                  resetDraft();
                  setEditing(false);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-[#7997E6]/30 px-4 py-2 text-sm font-black text-[#0E155E] transition hover:bg-[#7997E6]/10 dark:border-white/15 dark:text-white"
              >
                <X size={15} />
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="truncate text-sm font-bold text-[#0E155E] dark:text-white">
                  {task.taskTitle}
                </h4>
                <span className="inline-flex rounded-full bg-[#CAA9F3]/20 px-2.5 py-0.5 text-xs font-bold text-[#B37AD4]">
                  {task.subject}
                </span>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#0E155E]/50 dark:text-white/40">
                <CalendarClock size={14} />
                {formatDeadline(task.deadline)}
                <span className="text-[#7997E6]/70">Reminder:</span>
                {task.reminderTime ? formatDeadline(task.reminderTime) : "Not set"}
                {task.addToCalendar && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                    <Check size={12} />
                    Calendar
                  </span>
                )}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#0E155E]/45 dark:text-white/35">
                {task.studentName} - {task.phone}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <StatusBadge status={task.status} />
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="rounded-lg p-2 text-[#206ABC] transition hover:bg-[#206ABC]/10 dark:text-[#7997E6]"
                title="Edit task"
              >
                <Edit3 size={16} />
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className={`rounded-lg p-2 transition-all ${
                  confirming
                    ? "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400"
                    : "text-[#7997E6]/40 hover:bg-red-50 hover:text-red-500 dark:text-white/20 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                }`}
                title={confirming ? "Click again to confirm" : "Delete task"}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
