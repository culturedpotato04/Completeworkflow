import { automationMessage, triggerIntegration } from "@/lib/automation";
import { json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);
  const current = Number(payload.currentPercent || 65);
  const target = Number(payload.requiredPercent || 75);
  const classesNeeded = Math.max(0, Math.ceil((target - current) / 2));

  const result = await triggerIntegration("automation", {
    workflow: "attendance-risk-alerter",
    studentName: payload.studentName || "Demo Student",
    currentPercent: current,
    requiredPercent: target,
    classesNeeded,
  });

  return json({
    ok: true,
    classesNeeded,
    automation: result,
    message: automationMessage("Attendance risk alert", result),
  });
}
