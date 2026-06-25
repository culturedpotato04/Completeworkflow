"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Bell,
  Zap,
  BarChart3,
  BookOpen,
} from "lucide-react";
import { getTasks, getStudents, getAutomations } from "@/lib/store";
import { demoTasks, demoStudents, demoAutomations } from "@/data/demo-seed";

function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 20));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      setCount(current);
    }, 40);
    return () => clearInterval(interval);
  }, [target]);

  return (
    <div className="flex flex-col items-center gap-1 animate-counter-up">
      <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-br from-[#0E155E] to-[#206ABC] dark:from-[#7997E6] dark:to-[#CAA9F3] bg-clip-text text-transparent">
        {count}
      </span>
      <span className="text-sm text-[#4a5580] dark:text-[#a0aec0] font-medium">
        {label}
      </span>
    </div>
  );
}

const features = [
  {
    icon: Bell,
    title: "WhatsApp Reminders",
    description:
      "Never miss a deadline. Get automated WhatsApp messages before every assignment and exam via Twilio integration.",
    gradient: "from-[#0E155E] to-[#206ABC]",
  },
  {
    icon: Calendar,
    title: "Calendar Sync",
    description:
      "Tasks auto-create Google Calendar events. Your schedule stays perfectly synchronized without manual entry.",
    gradient: "from-[#206ABC] to-[#7997E6]",
  },
  {
    icon: Zap,
    title: "Smart Integrations Automations",
    description:
      "Powerful workflow automations — from notice broadcasting to study material generation — all running on Smart Integrations.",
    gradient: "from-[#7997E6] to-[#B37AD4]",
  },
] as const;

export default function HomePage() {
  const [stats, setStats] = useState({ tasks: 0, students: 0, automations: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const tasks = getTasks();
      const students = getStudents();
      const automations = getAutomations();

      setStats({
        tasks:
          tasks.length > 0
            ? tasks.filter((t) => t.status === "pending").length
            : demoTasks.filter((t) => t.status === "pending").length,
        students: students.length > 0 ? students.length : demoStudents.length,
        automations:
          automations.length > 0 ? automations.length : demoAutomations.length,
      });
      setMounted(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* ── Background Decoration ─────────── */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#7997E6]/15 via-[#CAA9F3]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-gradient-to-tl from-[#B37AD4]/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* ── Hero Section ──────────────────── */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#206ABC]/8 dark:bg-[#206ABC]/15 ring-1 ring-inset ring-[#206ABC]/20 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60" />
              <span className="rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-sm font-medium text-[#206ABC] dark:text-[#7997E6]">
              AI-Powered Student Platform
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] animate-slide-up">
            <span className="text-[#0E155E] dark:text-white">
              One place to{" "}
            </span>
            <span className="bg-gradient-to-r from-[#206ABC] via-[#7997E6] to-[#B37AD4] bg-clip-text text-transparent">
              remember
            </span>
            <br />
            {" "}
            <span className="text-[#0E155E] dark:text-white">
              college life.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-[#4a5580] dark:text-[#a0aec0] max-w-2xl mx-auto leading-relaxed animate-slide-up stagger-1">
            Automate assignments, sync deadlines to Google Calendar, get
            WhatsApp reminders, and let AI handle the busywork — so you can
            focus on what matters.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2">
            <Link
              href="/onboarding"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold text-white bg-gradient-to-r from-[#0E155E] to-[#206ABC] shadow-lg hover:shadow-xl hover:from-[#0E155E] hover:to-[#1a5ba8] transition-all duration-300"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold text-[#0E155E] dark:text-white bg-white dark:bg-[#151a3a] ring-1 ring-[#7997E6]/20 shadow-md hover:shadow-lg hover:ring-[#7997E6]/40 transition-all duration-300"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats Row ─────────────────────── */}
      {mounted && (
        <section className="px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="mx-auto max-w-3xl">
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              <div className="flex flex-col items-center p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#151a3a] ring-1 ring-[#7997E6]/10 shadow-md card-hover">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40">
                  <CheckCircle2 className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                </div>
                <AnimatedCounter target={stats.tasks} label="Pending Tasks" />
              </div>
              <div className="flex flex-col items-center p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#151a3a] ring-1 ring-[#7997E6]/10 shadow-md card-hover">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#206ABC]/10 dark:bg-[#206ABC]/20">
                  <BarChart3 className="h-5 w-5 text-[#206ABC] dark:text-[#7997E6]" />
                </div>
                <AnimatedCounter
                  target={stats.students}
                  label="Students"
                />
              </div>
              <div className="flex flex-col items-center p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#151a3a] ring-1 ring-[#7997E6]/10 shadow-md card-hover">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#B37AD4]/10 dark:bg-[#B37AD4]/20">
                  <Zap className="h-5 w-5 text-[#B37AD4] dark:text-[#CAA9F3]" />
                </div>
                <AnimatedCounter
                  target={stats.automations}
                  label="Automations"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Feature Preview ───────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0E155E] dark:text-white">
              Everything you need,{" "}
              <span className="bg-gradient-to-r from-[#206ABC] to-[#B37AD4] bg-clip-text text-transparent">
                automated
              </span>
            </h2>
            <p className="mt-3 text-[#4a5580] dark:text-[#a0aec0] max-w-lg mx-auto">
              From task reminders to AI study summaries — CampusFlow handles the
              boring stuff so you don&apos;t have to.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`group relative p-6 rounded-2xl bg-white dark:bg-[#151a3a] ring-1 ring-[#7997E6]/10 shadow-md card-hover animate-slide-up stagger-${i + 1}`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feat.gradient} shadow-md mb-4`}
                  >
                    <Icon className="h-5 w-5 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0E155E] dark:text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#4a5580] dark:text-[#a0aec0] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="mx-auto max-w-2xl text-center">
          <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0E155E] to-[#206ABC] shadow-2xl overflow-hidden">
            {/* Decorative glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#7997E6]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#B37AD4]/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

            <div className="relative">
              <BookOpen className="h-10 w-10 text-white/80 mx-auto mb-4" />
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Ready to automate your semester?
              </h3>
              <p className="text-white/70 mb-8 max-w-md mx-auto">
                Register your profile, add your subjects, and let CampusFlow
                take care of the rest.
              </p>
              <Link
                href="/onboarding"
                className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold text-[#0E155E] bg-white hover:bg-[#f8f9fc] shadow-lg transition-all duration-200"
              >
                Start Now
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
