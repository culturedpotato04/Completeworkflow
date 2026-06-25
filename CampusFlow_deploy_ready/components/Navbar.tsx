"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  Moon,
  Sun,
  Menu,
  X,
  LayoutDashboard,
  CheckSquare,
  Megaphone,
  Boxes,
  Zap,
} from "lucide-react";
import { isDarkMode, setDarkMode, initDarkMode } from "@/lib/store";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/notices", label: "Notices", icon: Megaphone },
  { href: "/modules", label: "Modules", icon: Boxes },
  { href: "/automations", label: "Automations", icon: Zap },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(() => isDarkMode());
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    initDarkMode();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => setMenuOpen(false), 0);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    setDarkMode(next);
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-[#0a0e27]/80 backdrop-blur-xl shadow-sm border-b border-[#7997E6]/20"
          : "bg-white/60 dark:bg-[#0a0e27]/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* ── Logo ──────────────────────────── */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#0E155E] to-[#206ABC] shadow-md group-hover:shadow-lg transition-shadow duration-200">
              <GraduationCap className="h-5 w-5 text-white" strokeWidth={2} />
            </div>
            <span className="text-lg font-bold tracking-tight text-[#0E155E] dark:text-white">
              Campus
              <span className="bg-gradient-to-r from-[#206ABC] to-[#B37AD4] bg-clip-text text-transparent">
                Flow
              </span>
            </span>
          </Link>

          {/* ── Desktop Nav Links ─────────────── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#206ABC]/10 text-[#206ABC] dark:bg-[#206ABC]/20 dark:text-[#7997E6]"
                      : "text-[#4a5580] dark:text-[#a0aec0] hover:bg-[#7997E6]/8 hover:text-[#0E155E] dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={active ? 2.2 : 1.8} />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* ── Right Actions ─────────────────── */}
          <div className="flex items-center gap-3">
            {/* Status Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 ring-1 ring-inset ring-amber-200 dark:ring-amber-800">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-60" />
                <span className="rounded-full h-1.5 w-1.5 bg-amber-400" />
              </span>
              <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                Demo
              </span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDark}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#4a5580] dark:text-[#a0aec0] hover:bg-[#7997E6]/10 dark:hover:bg-[#7997E6]/10 transition-colors duration-200"
              aria-label="Toggle dark mode"
            >
              {dark ? (
                <Sun className="h-[18px] w-[18px]" strokeWidth={2} />
              ) : (
                <Moon className="h-[18px] w-[18px]" strokeWidth={2} />
              )}
            </button>

            {/* Get Started CTA */}
            <Link
              href="/onboarding"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0E155E] to-[#206ABC] hover:from-[#0E155E] hover:to-[#1a5ba8] shadow-md hover:shadow-lg transition-all duration-200"
            >
              Get Started
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg text-[#4a5580] dark:text-[#a0aec0] hover:bg-[#7997E6]/10 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu Panel ─────────────── */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen ? "max-h-80 opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 pt-2 border-t border-[#7997E6]/15 dark:border-[#7997E6]/10">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#206ABC]/10 text-[#206ABC] dark:bg-[#206ABC]/20 dark:text-[#7997E6]"
                      : "text-[#4a5580] dark:text-[#a0aec0] hover:bg-[#7997E6]/8 hover:text-[#0E155E] dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={active ? 2.2 : 1.8} />
                  {label}
                </Link>
              );
            })}
            <Link
              href="/onboarding"
              className="mt-2 flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0E155E] to-[#206ABC] shadow-md"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
