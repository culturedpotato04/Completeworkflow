"use client";

type StatusVariant = "pending" | "sent" | "demo" | "live" | "error" | "loading";

const VARIANT_STYLES: Record<StatusVariant, string> = {
  pending:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  sent: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  demo: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  live: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  error: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  loading:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 animate-pulse",
};

export default function StatusBadge({ status }: { status: string }) {
  const key = (status ?? "demo").toLowerCase() as StatusVariant;
  const styles = VARIANT_STYLES[key] ?? VARIANT_STYLES.demo;

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${styles}`}
    >
      {status}
    </span>
  );
}
