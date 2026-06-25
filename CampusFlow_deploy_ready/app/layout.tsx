import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CampusFlow — Student Automation Platform",
  description:
    "AI-powered student productivity hub with WhatsApp reminders, Google Calendar events, and Smart Integrations automations. Built with Next.js, Groq AI, and Supabase.",
  keywords: [
    "student",
    "productivity",
    "AI",
    "WhatsApp",
    "Google Calendar",
    "Smart Integrations",
    "automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#f8f9fc] text-[#0E155E] transition-colors duration-300 dark:bg-[#0a0e27] dark:text-[#e8ecf4]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
