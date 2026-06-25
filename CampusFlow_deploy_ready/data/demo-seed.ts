import type { Student, Task, AutomationEntry } from "@/lib/store";

export const demoStudents: Student[] = [
  {
    id: "stu-001",
    name: "Aarav Sharma",
    branch: "CSE",
    year: "3",
    subjects: "OS, DBMS, CN, DAA",
    phone: "+919876543210",
    googleEmail: "aarav.sharma@gmail.com",
    createdAt: "2026-06-20T09:15:00.000Z",
  },
  {
    id: "stu-002",
    name: "Meera Patel",
    branch: "ECE",
    year: "2",
    subjects: "Signals & Systems, Digital Electronics, EM Theory",
    phone: "+919876543211",
    googleEmail: "meera.patel@gmail.com",
    createdAt: "2026-06-20T10:30:00.000Z",
  },
  {
    id: "stu-003",
    name: "Ishaan Verma",
    branch: "IT",
    year: "3",
    subjects: "Web Dev, DBMS, Software Engineering, CN",
    phone: "+919876543212",
    googleEmail: "ishaan.verma@gmail.com",
    createdAt: "2026-06-21T08:45:00.000Z",
  },
  {
    id: "stu-004",
    name: "Nisha Reddy",
    branch: "CSE",
    year: "4",
    subjects: "Machine Learning, Cloud Computing, Big Data",
    phone: "+919876543213",
    googleEmail: "nisha.reddy@gmail.com",
    createdAt: "2026-06-21T14:00:00.000Z",
  },
  {
    id: "stu-005",
    name: "Rohan Gupta",
    branch: "MECH",
    year: "2",
    subjects: "Thermodynamics, Fluid Mechanics, SOM, Engineering Drawing",
    phone: "+919876543214",
    googleEmail: "rohan.gupta@gmail.com",
    createdAt: "2026-06-22T11:20:00.000Z",
  },
];

export const demoTasks: Task[] = [
  {
    id: "task-001",
    studentName: "Aarav Sharma",
    phone: "+919876543210",
    subject: "Operating Systems",
    taskTitle: "OS Assignment — Process Scheduling Algorithms",
    deadline: "2026-06-28T23:59:00.000Z",
    reminderTime: "2026-06-28T09:00:00.000Z",
    addToCalendar: true,
    status: "pending",
    createdAt: "2026-06-22T10:00:00.000Z",
  },
  {
    id: "task-002",
    studentName: "Meera Patel",
    phone: "+919876543211",
    subject: "DBMS",
    taskTitle: "DBMS Lab — ER Diagram & Normalization Report",
    deadline: "2026-06-30T17:00:00.000Z",
    reminderTime: "2026-06-30T08:00:00.000Z",
    addToCalendar: true,
    status: "demo",
    createdAt: "2026-06-22T11:15:00.000Z",
  },
  {
    id: "task-003",
    studentName: "Ishaan Verma",
    phone: "+919876543212",
    subject: "Computer Networks",
    taskTitle: "CN Project — Socket Programming Chat App",
    deadline: "2026-07-02T23:59:00.000Z",
    reminderTime: "2026-07-02T10:00:00.000Z",
    addToCalendar: false,
    status: "pending",
    createdAt: "2026-06-23T09:30:00.000Z",
  },
  {
    id: "task-004",
    studentName: "Nisha Reddy",
    phone: "+919876543213",
    subject: "Data Structures & Algorithms",
    taskTitle: "DSA Practice — Solve 20 LeetCode Medium Problems",
    deadline: "2026-07-04T23:59:00.000Z",
    reminderTime: "2026-07-04T07:00:00.000Z",
    addToCalendar: true,
    status: "sent",
    createdAt: "2026-06-23T15:45:00.000Z",
  },
  {
    id: "task-005",
    studentName: "Rohan Gupta",
    phone: "+919876543214",
    subject: "Engineering Mathematics",
    taskTitle: "Maths Tutorial — Laplace Transforms & Fourier Series",
    deadline: "2026-07-05T14:00:00.000Z",
    reminderTime: "2026-07-05T08:00:00.000Z",
    addToCalendar: true,
    status: "pending",
    createdAt: "2026-06-24T08:00:00.000Z",
  },
];

export type Notice = {
  id: string;
  title: string;
  body: string;
  category: "exam" | "event" | "general";
  date: string;
  urgent: boolean;
};

export const demoNotices: Notice[] = [
  {
    id: "notice-001",
    title: "End Semester Exam Schedule Released",
    body: "The end semester examination for all branches will commence from July 10, 2026. Students are advised to download their hall tickets from the university portal. Seating arrangements will be displayed on the department notice boards 2 days prior.",
    category: "exam",
    date: "2026-06-24T06:00:00.000Z",
    urgent: true,
  },
  {
    id: "notice-002",
    title: "TechFest 2026 — Registrations Open",
    body: "Annual technical festival 'InnoVerse 2026' registrations are now open. Events include Hackathon, Paper Presentation, Robo Wars, and Coding Contest. Register in teams of 2–4 by July 1. Prizes worth ₹2,00,000 to be won!",
    category: "event",
    date: "2026-06-23T10:00:00.000Z",
    urgent: false,
  },
  {
    id: "notice-003",
    title: "Library Books Return Reminder",
    body: "All students are reminded to return borrowed library books before June 30, 2026. Late returns will incur a fine of ₹5 per day per book. Digital library access cards can be renewed at the circulation desk.",
    category: "general",
    date: "2026-06-22T08:30:00.000Z",
    urgent: false,
  },
];

export const demoAutomations: AutomationEntry[] = [
  {
    id: "auto-001",
    workflow: "WhatsApp Reminder",
    details: "Sent task reminder to Aarav Sharma for OS Assignment",
    status: "demo",
    timestamp: "2026-06-24T09:00:00.000Z",
  },
  {
    id: "auto-002",
    workflow: "Google Calendar",
    details: "Created calendar event for DBMS Lab deadline — Meera Patel",
    status: "demo",
    timestamp: "2026-06-24T09:05:00.000Z",
  },
  {
    id: "auto-003",
    workflow: "Smart Integrations Webhook",
    details: "Triggered onboarding workflow for new student Rohan Gupta",
    status: "demo",
    timestamp: "2026-06-24T09:10:00.000Z",
  },
  {
    id: "auto-004",
    workflow: "Groq AI Summary",
    details: "Generated study summary for Computer Networks — Ishaan Verma",
    status: "demo",
    timestamp: "2026-06-24T09:15:00.000Z",
  },
  {
    id: "auto-005",
    workflow: "Notice Broadcast",
    details: "Broadcasted exam schedule notice to 5 registered students",
    status: "demo",
    timestamp: "2026-06-24T09:20:00.000Z",
  },
];
