import { summarizeNotice } from "@/lib/ai";
import { automationMessage, triggerIntegration } from "@/lib/automation";
import { cleanPhoneList, json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);
  const noticeText = String(payload.noticeText || "");
  const summary = await summarizeNotice(noticeText);

  const result = await triggerIntegration("automation", {
    workflow: "notice-summarizer-broadcast",
    noticeText,
    aiSummary: summary,
    eventTitle: payload.eventTitle || "Campus notice",
    eventDate: payload.eventDate || new Date().toISOString(),
    phoneList: cleanPhoneList(payload.phoneList),
  });

  return json({
    ok: true,
    summary,
    automation: result,
    message: automationMessage("Notice broadcast", result),
  });
}
