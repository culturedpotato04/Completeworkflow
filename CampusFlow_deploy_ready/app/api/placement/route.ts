import { automationMessage, triggerIntegration } from "@/lib/automation";
import { json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);
  const prepPlan = ["DSA revision", "Resume polish", "Mock interview"];

  const result = await triggerIntegration("automation", {
    workflow: "placement-prep-tracker",
    studentName: payload.studentName || "Demo Student",
    company: payload.company || "Demo Company",
    role: payload.role || "Frontend Engineer",
    prepPlan,
  });

  return json({
    ok: true,
    prepPlan,
    automation: result,
    message: automationMessage("Placement prep", result),
  });
}
