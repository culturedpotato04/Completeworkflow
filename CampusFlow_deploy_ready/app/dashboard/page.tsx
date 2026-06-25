"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ClipboardList,
  Calendar,
  Zap,
  TrendingUp,
  Lightbulb,
  Plus,
  Megaphone,
  BookOpen,
  UserPlus,
  Clock,
} from "lucide-react";
import DashboardCard from "@/components/DashboardCard";
import StatusBadge from "@/components/StatusBadge";
import {
  getActiveStudent,
  getTasks,
  getAutomations,
  type Task,
  type AutomationEntry,
  type Student,
} from "@/lib/store";

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function relativeTime(iso: string, now: number): string {
  const diff = now - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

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

const QUICK_ACTIONS = [
  {
    label: "Add Deadline",
    href: "/tasks",
    icon: Plus,
    accent: "from-[#206ABC] to-[#0E155E]",
  },
  {
    label: "Summarize Notice",
    href: "/notices",
    icon: Megaphone,
    accent: "from-[#B37AD4] to-[#CAA9F3]",
  },
  {
    label: "Study Buddy",
    href: "/modules",
    icon: BookOpen,
    accent: "from-[#7997E6] to-[#206ABC]",
  },
  {
    label: "Add Student",
    href: "/onboarding",
    icon: UserPlus,
    accent: "from-[#CAA9F3] to-[#B37AD4]",
  },
];

export default function DashboardPage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [automations, setAutomations] = useState<AutomationEntry[]>([]);
  const [tip, setTip] = useState<string>("");
  const [tipLoading, setTipLoading] = useState(true);
  const [now, setNow] = useState(0);
  const [studyScore, setStudyScore] = useState(87);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setNow(Date.now());
      setStudyScore(Math.floor(Math.random() * 21) + 75);
      setStudent(getActiveStudent());
      setTasks(getTasks());
      setAutomations(getAutomations());
    }, 0);

    async function fetchTip() {
      try {
        const res = await fetch("/api/ai/tip");
        const data = await res.json();
        setTip(data.tip || "");
      } catch {
        setTip(
          "Pick one deadline, block 25 minutes today, and send yourself the reminder before the day gets noisy.",
        );
      } finally {
        setTipLoading(false);
      }
    }
    fetchTip();

    return () => window.clearTimeout(timeout);
  }, []);

  const upcomingTasks = tasks
    .filter((t) => now === 0 || new Date(t.deadline).getTime() > now)
    .sort(
      (a, b) =>
        new Date(a.deadline).getTime() - new Date(b.deadline).getTime(),
    );

  const upcomingCount = upcomingTasks.length;
  const recentAutomations = [...automations].reverse().slice(0, 5);
  const name = student?.name || "Student";

  return (
    <main className="mx-auto min-h-[80vh] max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Welcome */}
      <section className="mb-10">
        <h1 className="text-3xl font-black tracking-tight text-[#0E155E] dark:text-white sm:text-4xl">
          {getGreeting()},{" "}
          <span className="bg-gradient-to-r from-[#206ABC] to-[#B37AD4] bg-clip-text text-transparent">
            {name}
          </span>
          !
        </h1>
        <p className="mt-2 text-[#0E155E]/60 dark:text-white/50">
          Here&apos;s your productivity overview for today.
        </p>
      </section>

      {/* Stats Row */}
      <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          label="Total Tasks"
          value={tasks.length}
          icon={<ClipboardList size={28} />}
          gradient="from-[#206ABC]/5 to-[#7997E6]/10"
        />
        <DashboardCard
          label="Upcoming Deadlines"
          value={upcomingCount}
          icon={<Calendar size={28} />}
          gradient="from-[#B37AD4]/5 to-[#CAA9F3]/10"
        />
        <DashboardCard
          label="Automations Run"
          value={automations.length}
          icon={<Zap size={28} />}
          gradient="from-[#7997E6]/5 to-[#206ABC]/10"
        />
        <DashboardCard
          label="Study Score"
          value={studyScore}
          icon={<TrendingUp size={28} />}
          gradient="from-[#CAA9F3]/5 to-[#B37AD4]/10"
        />
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          {/* AI Tip */}
          <section className="relative overflow-hidden rounded-2xl border border-[#B37AD4]/30 bg-gradient-to-br from-[#B37AD4]/10 via-[#CAA9F3]/10 to-[#7997E6]/10 p-6 shadow-sm dark:border-[#B37AD4]/20 dark:from-[#B37AD4]/5 dark:via-transparent dark:to-transparent">
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#B37AD4]/20 animate-pulse" />
            <div className="relative flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#B37AD4]/20 text-[#B37AD4]">
                <Lightbulb size={22} />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-[#B37AD4]">
                  AI Tip of the Day
                </h3>
                {tipLoading ? (
                  <div className="mt-2 space-y-2">
                    <div className="h-3 w-full animate-pulse rounded bg-[#B37AD4]/15" />
                    <div className="h-3 w-2/3 animate-pulse rounded bg-[#B37AD4]/10" />
                  </div>
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#0E155E]/80 dark:text-white/70">
                    {tip}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Today's Schedule */}
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-[#0E155E] dark:text-white">
              <Clock size={20} className="text-[#206ABC]" />
              Today&apos;s Schedule
            </h2>
            {upcomingTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#7997E6]/30 bg-[#7997E6]/5 px-6 py-12 text-center dark:border-white/10 dark:bg-white/5">
                <p className="text-4xl">🎉</p>
                <p className="mt-3 text-sm font-bold text-[#0E155E]/60 dark:text-white/50">
                  No deadlines today! Enjoy your free time.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {upcomingTasks.slice(0, 6).map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-xl border border-[#7997E6]/15 bg-white px-4 py-3 transition hover:shadow-sm dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#0E155E] dark:text-white">
                        {task.taskTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#0E155E]/50 dark:text-white/40">
                        <span className="font-semibold text-[#B37AD4]">
                          {task.subject}
                        </span>
                        {" · "}
                        {formatDeadline(task.deadline)}
                      </p>
                    </div>
                    <StatusBadge status={task.status} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-8">
          {/* Quick Actions */}
          <section>
            <h2 className="mb-4 text-lg font-black text-[#0E155E] dark:text-white">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className={`group flex flex-col items-center gap-3 rounded-2xl border border-[#7997E6]/15 bg-white p-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5`}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${action.accent} text-white shadow-sm`}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="text-sm font-bold text-[#0E155E] dark:text-white">
                      {action.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Recent Automations */}
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-black text-[#0E155E] dark:text-white">
              <Zap size={18} className="text-[#B37AD4]" />
              Recent Automations
            </h2>
            {recentAutomations.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#7997E6]/30 bg-[#7997E6]/5 px-6 py-10 text-center dark:border-white/10 dark:bg-white/5">
                <p className="text-sm font-bold text-[#0E155E]/50 dark:text-white/40">
                  No automations run yet. Try adding a task or notice!
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentAutomations.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between rounded-xl border border-[#7997E6]/15 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#0E155E] dark:text-white">
                        {entry.workflow}
                      </p>
                      <p className="mt-0.5 text-xs text-[#0E155E]/50 dark:text-white/40">
                        {relativeTime(entry.timestamp, now || Date.parse(entry.timestamp))}
                      </p>
                    </div>
                    <StatusBadge status={entry.status} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
