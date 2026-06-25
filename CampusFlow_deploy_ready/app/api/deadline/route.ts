import { automationMessage, triggerIntegration } from "@/lib/automation";
import { buildStudyPlan } from "@/lib/deadline-plan";
import { json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);
  const studyPlan = buildStudyPlan(
    String(payload.subject || "General"),
    String(payload.taskTitle || "College deadline"),
    String(payload.deadline || new Date().toISOString()),
  );
  const result = await triggerIntegration("automation", {
    workflow: "smart-deadline-manager",
    studentName: payload.studentName || "Demo Student",
    subject: payload.subject || "General",
    taskTitle: payload.taskTitle || "College deadline",
    deadline: payload.deadline || new Date().toISOString(),
    studyPlan,
  });

  return json({
    ok: true,
    plan: studyPlan,
    automation: result,
    message: automationMessage("Smart deadline manager", result),
  });
}
