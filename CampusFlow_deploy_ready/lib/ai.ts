const fallbackSummary = [
  "Important deadline or event date detected.",
  "Students should complete the required action on time.",
  "CampusFlow can broadcast this summary and add it to Calendar.",
];

export async function summarizeNotice(noticeText: string) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return fallbackSummary;
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "Summarize college notices for Indian B.Tech students. Return exactly three short bullet lines without markdown bullets.",
        },
        {
          role: "user",
          content: noticeText,
        },
      ],
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    return fallbackSummary;
  }

  const data = await response.json();
  const text = String(data.choices?.[0]?.message?.content || "");
  const bullets = text
    .split("\n")
    .map((line) => line.replace(/^[-*0-9. ]+/, "").trim())
    .filter(Boolean)
    .slice(0, 3);

  return bullets.length ? bullets : fallbackSummary;
}

export async function generateFlashcards(notesText: string) {
  const apiKey = process.env.GROQ_API_KEY;

  const fallbackFlashcards = [
    { question: "What is the core concept here?", answer: "Break complex topics into smaller parts." },
    { question: "How to memorize effectively?", answer: "Use active recall and spaced repetition." },
  ];

  if (!apiKey || !notesText) return fallbackFlashcards;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content:
              "You are an AI study assistant. Generate exactly 3 flashcards from the given notes. Return ONLY a valid JSON array of objects with 'question' and 'answer' keys. No markdown blocks, no extra text.",
          },
          {
            role: "user",
            content: notesText,
          },
        ],
        temperature: 0.2,
      }),
    });

    if (!response.ok) return fallbackFlashcards;

    const data = await response.json();
    const text = String(data.choices?.[0]?.message?.content || "").trim();
    
    // Attempt to parse JSON array
    const parsed = JSON.parse(text.replace(/```json/g, "").replace(/```/g, ""));
    return Array.isArray(parsed) ? parsed.slice(0, 3) : fallbackFlashcards;
  } catch {
    return fallbackFlashcards;
  }
}

export function aiTip() {
  return "Pick one deadline, block 25 minutes today, and send yourself the reminder before the day gets noisy.";
}
