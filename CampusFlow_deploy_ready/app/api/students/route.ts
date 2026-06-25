import { json, readPayload } from "@/lib/payloads";

export async function POST(request: Request) {
  const payload = await readPayload(request);

  return json({
    ok: true,
    student: {
      name: payload.name || "Demo Student",
      branch: payload.branch || "CSE",
      year: payload.year || "3",
      subjects: payload.subjects || "OS, DBMS, CN",
      phone: payload.phone || "+910000000000",
      googleEmail: payload.googleEmail || "student@example.com",
    },
    message:
      "Student onboarding saved in demo mode. Connect Supabase to persist records.",
  });
}
