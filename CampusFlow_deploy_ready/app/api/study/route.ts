import { generateFlashcards } from "@/lib/ai";
import { automationMessage, triggerIntegration } from "@/lib/automation";
import { json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);
  const notesText = String(payload.studyNotes || "Key concepts of Operating Systems");
  
  const flashcards = await generateFlashcards(notesText);

  const result = await triggerIntegration("automation", {
    workflow: "ai-study-buddy",
    studentName: payload.studentName || "Demo Student",
    phone: payload.phone || "+910000000000",
    flashcards,
    calendarBlock: "Focused study session",
  });

  return json({
    ok: true,
    flashcards,
    automation: result,
    message: automationMessage("AI study buddy", result),
  });
}
