// ---------------------------------------------------------------------------
// CampusFlow – localStorage persistence layer
// ---------------------------------------------------------------------------

export interface Student {
  id: string;
  name: string;
  branch: string;
  year: string;
  subjects: string;
  phone: string;
  googleEmail: string;
  createdAt: string;
}

export interface Task {
  id: string;
  studentName: string;
  phone: string;
  subject: string;
  taskTitle: string;
  deadline: string;
  reminderTime: string;
  addToCalendar: boolean;
  status: "pending" | "sent" | "demo";
  createdAt: string;
}

export interface AutomationEntry {
  id: string;
  workflow: string;
  status: "live" | "demo" | "error";
  timestamp: string;
  details?: string;
}

// ---- helpers ---------------------------------------------------------------

function read<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// ---- Students --------------------------------------------------------------

const STUDENTS_KEY = "campusflow_students";

export function getStudents(): Student[] {
  return read<Student>(STUDENTS_KEY);
}

export function addStudent(data: Omit<Student, "id" | "createdAt">): Student {
  const student: Student = {
    ...data,
    id: uid(),
    createdAt: new Date().toISOString(),
  };
  const list = getStudents();
  list.push(student);
  write(STUDENTS_KEY, list);
  return student;
}

export function getActiveStudent(): Student | null {
  const students = getStudents();
  return students.length > 0 ? students[students.length - 1] : null;
}

// ---- Tasks -----------------------------------------------------------------

const TASKS_KEY = "campusflow_tasks";

export function getTasks(): Task[] {
  return read<Task>(TASKS_KEY);
}

export function addTask(data: Omit<Task, "id" | "createdAt">): Task {
  const task: Task = {
    ...data,
    id: uid(),
    createdAt: new Date().toISOString(),
  };
  const list = getTasks();
  list.push(task);
  write(TASKS_KEY, list);
  return task;
}

export function updateTaskStatus(id: string, status: Task["status"]) {
  const list = getTasks();
  const idx = list.findIndex((t) => t.id === id);
  if (idx !== -1) {
    list[idx].status = status;
    write(TASKS_KEY, list);
  }
}

export function updateTask(
  id: string,
  patch: Partial<Omit<Task, "id" | "createdAt">>,
): Task | null {
  const list = getTasks();
  const idx = list.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  list[idx] = { ...list[idx], ...patch };
  write(TASKS_KEY, list);
  return list[idx];
}

export function deleteTask(id: string) {
  const list = getTasks().filter((t) => t.id !== id);
  write(TASKS_KEY, list);
}

// ---- Automations -----------------------------------------------------------

const AUTO_KEY = "campusflow_automations";

export function getAutomations(): AutomationEntry[] {
  return read<AutomationEntry>(AUTO_KEY);
}

export function addAutomation(
  data: Omit<AutomationEntry, "id" | "timestamp">,
): AutomationEntry {
  const entry: AutomationEntry = {
    ...data,
    id: uid(),
    timestamp: new Date().toISOString(),
  };
  const list = getAutomations();
  list.push(entry);
  write(AUTO_KEY, list);
  return entry;
}

export function clearAutomations() {
  write(AUTO_KEY, []);
}

// ---- Dark Mode -------------------------------------------------------------

const DARK_MODE_KEY = "campusflow_dark_mode";

export function isDarkMode(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(DARK_MODE_KEY) === "true";
}

export function setDarkMode(on: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(DARK_MODE_KEY, String(on));
  document.documentElement.classList.toggle("dark", on);
}

export function initDarkMode(): void {
  if (typeof window === "undefined") return;
  const on = localStorage.getItem(DARK_MODE_KEY) === "true";
  document.documentElement.classList.toggle("dark", on);
}
