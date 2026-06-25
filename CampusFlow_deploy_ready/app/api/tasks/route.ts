import { automationMessage, triggerIntegration } from "@/lib/automation";
import { buildStudyPlan } from "@/lib/deadline-plan";
import { json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);

  const taskPayload = {
    workflow: "deadline-reminder",
    studentName: payload.studentName || "Demo Student",
    phone: payload.phone || "+910000000000",
    subject: payload.subject || "General",
    taskTitle: payload.taskTitle || `${payload.subject || "College"} deadline`,
    deadline: payload.deadline || new Date().toISOString(),
    reminderTime: payload.reminderTime || payload.deadline || new Date().toISOString(),
    addToCalendar: payload.addToCalendar === "on" || payload.addToCalendar === true,
  };
  const studyPlan = buildStudyPlan(
    String(taskPayload.subject),
    String(taskPayload.taskTitle),
    String(taskPayload.deadline),
  );

  const result = await triggerIntegration("automation", {
    ...taskPayload,
    studyPlan,
  });

  return json({
    ok: true,
    task: taskPayload,
    studyPlan,
    automation: result,
    message: automationMessage("Deadline automation", result),
  });
}
