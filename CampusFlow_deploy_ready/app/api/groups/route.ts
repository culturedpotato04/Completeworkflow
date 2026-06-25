import { automationMessage, triggerIntegration } from "@/lib/automation";
import { json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);
  const matches = ["Aarav", "Meera", "Ishaan"];

  const result = await triggerIntegration("automation", {
    workflow: "study-group-scheduler",
    studentName: payload.studentName || "Demo Student",
    subject: payload.subject || "Operating Systems",
    emails: payload.emails || "aarav@demo.com, meera@demo.com",
    matches,
  });

  return json({
    ok: true,
    matches,
    automation: result,
    message: automationMessage("Study group invite", result),
  });
}
