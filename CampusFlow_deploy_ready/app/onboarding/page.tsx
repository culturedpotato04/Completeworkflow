"use client";

import { useState } from "react";
import { addStudent, addAutomation } from "@/lib/store";
import {
  User,
  BookOpen,
  Phone,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import Link from "next/link";

interface FormData {
  name: string;
  branch: string;
  year: string;
  subjects: string;
  phone: string;
  googleEmail: string;
}

const INITIAL: FormData = {
  name: "",
  branch: "",
  year: "3",
  subjects: "",
  phone: "+91",
  googleEmail: "",
};

const STEP_LABELS = ["Personal", "Academic", "Contact"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validateStep(): boolean {
    const errs: typeof errors = {};
    if (step === 0) {
      if (!form.name.trim()) errs.name = "Name is required";
      if (!form.branch.trim()) errs.branch = "Branch is required";
    }
    if (step === 1) {
      if (!form.subjects.trim()) errs.subjects = "Enter at least one subject";
    }
    if (step === 2) {
      if (!form.phone.startsWith("+91") || form.phone.length < 13)
        errs.phone = "Phone must start with +91 and have 10 digits";
      if (
        !form.googleEmail.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.googleEmail)
      )
        errs.googleEmail = "Valid email is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function next() {
    if (validateStep()) setStep((s) => Math.min(s + 1, 2));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit() {
    if (!validateStep()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      addStudent({
        name: form.name,
        branch: form.branch,
        year: form.year,
        subjects: form.subjects,
        phone: form.phone,
        googleEmail: form.googleEmail,
      });

      addAutomation({
        workflow: "Student Onboarding",
        status: data.automation?.mode === "live" ? "live" : "demo",
        details: data.message || "Student registered successfully",
      });

      setDone(true);
    } catch {
      setErrors({ name: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#7997E6]/40 bg-white/60 dark:bg-white/10 dark:border-white/20 dark:text-white px-4 py-3 text-[#0E155E] placeholder:text-[#7997E6]/60 focus:border-[#206ABC] focus:outline-none focus:ring-2 focus:ring-[#206ABC]/30 transition-all";

  if (done) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#7997E6]/30 bg-white/70 p-10 text-center shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0e27]/70">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/40">
            <CheckCircle2
              className="h-10 w-10 text-emerald-600 dark:text-emerald-400 animate-[scale-in_0.4s_ease-out]"
              strokeWidth={2.5}
            />
          </div>
          <h2 className="text-3xl font-black text-[#0E155E] dark:text-white">
            Welcome to CampusFlow!
          </h2>
          <p className="mt-3 text-[#0E155E]/70 dark:text-white/60">
            You&apos;re all set, {form.name}. Your student profile has been
            created.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#206ABC] to-[#0E155E] px-8 py-3.5 font-bold text-white shadow-lg transition hover:opacity-90"
          >
            Go to Dashboard
            <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            {STEP_LABELS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (i < step) setStep(i);
                }}
                className={`flex items-center gap-2 text-sm font-bold transition-colors ${
                  i <= step
                    ? "text-[#206ABC] dark:text-[#7997E6]"
                    : "text-[#7997E6]/40 dark:text-white/30"
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-black transition-all ${
                    i < step
                      ? "bg-[#206ABC] text-white"
                      : i === step
                        ? "bg-[#206ABC] text-white ring-4 ring-[#206ABC]/20"
                        : "bg-[#7997E6]/20 text-[#7997E6]/60 dark:bg-white/10 dark:text-white/40"
                  }`}
                >
                  {i < step ? <CheckCircle2 size={14} /> : i + 1}
                </span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#7997E6]/20 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#206ABC] to-[#B37AD4] transition-all duration-500 ease-out"
              style={{ width: `${((step + 1) / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-[#7997E6]/30 bg-white/70 p-8 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0e27]/70">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${step * 100}%)` }}
            >
              {/* Step 1 – Personal */}
              <div className="w-full flex-shrink-0 px-1">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#206ABC]/10 text-[#206ABC] dark:bg-[#206ABC]/20">
                    <User size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#0E155E] dark:text-white">
                      Personal Details
                    </h2>
                    <p className="text-sm text-[#0E155E]/60 dark:text-white/50">
                      Let&apos;s start with your name
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Aarav Sharma"
                      className={inputClass}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                      Branch
                    </label>
                    <input
                      type="text"
                      value={form.branch}
                      onChange={(e) => set("branch", e.target.value)}
                      placeholder="Computer Science (CSE)"
                      className={inputClass}
                    />
                    {errors.branch && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {errors.branch}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 2 – Academic */}
              <div className="w-full flex-shrink-0 px-1">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B37AD4]/10 text-[#B37AD4] dark:bg-[#B37AD4]/20">
                    <BookOpen size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#0E155E] dark:text-white">
                      Academic Info
                    </h2>
                    <p className="text-sm text-[#0E155E]/60 dark:text-white/50">
                      Year and subjects you&apos;re studying
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                      Year
                    </label>
                    <select
                      value={form.year}
                      onChange={(e) => set("year", e.target.value)}
                      className={inputClass}
                    >
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                      Subjects (comma separated)
                    </label>
                    <input
                      type="text"
                      value={form.subjects}
                      onChange={(e) => set("subjects", e.target.value)}
                      placeholder="OS, DBMS, Computer Networks"
                      className={inputClass}
                    />
                    {errors.subjects && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {errors.subjects}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 3 – Contact */}
              <div className="w-full flex-shrink-0 px-1">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-[#0E155E] dark:text-white">
                      Contact Info
                    </h2>
                    <p className="text-sm text-[#0E155E]/60 dark:text-white/50">
                      WhatsApp number and Google email
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                      WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder="+919876543210"
                      className={inputClass}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-bold text-[#0E155E]/80 dark:text-white/70">
                      Google Email
                    </label>
                    <input
                      type="email"
                      value={form.googleEmail}
                      onChange={(e) => set("googleEmail", e.target.value)}
                      placeholder="aarav@gmail.com"
                      className={inputClass}
                    />
                    {errors.googleEmail && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {errors.googleEmail}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={back}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#7997E6]/30 px-5 py-3 text-sm font-bold text-[#0E155E] transition hover:bg-[#7997E6]/10 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 2 ? (
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#206ABC] to-[#0E155E] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-90"
              >
                Next
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#B37AD4] to-[#206ABC] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:opacity-90 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Registering…
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} />
                    Register
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
