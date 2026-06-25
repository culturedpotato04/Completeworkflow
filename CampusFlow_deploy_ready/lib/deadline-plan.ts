export function buildStudyPlan(
  subject: string,
  taskTitle: string,
  deadline: string,
): string[] {
  const dueAt = new Date(deadline).getTime();
  const hoursLeft = Math.max(1, Math.ceil((dueAt - Date.now()) / 3600000));
  const daysLeft = Math.max(1, Math.ceil(hoursLeft / 24));
  const topic = subject || "this subject";
  const task = taskTitle || "the deadline";

  if (hoursLeft <= 24) {
    return [
      `Block 45 minutes now to outline ${task} for ${topic}.`,
      "Spend the next session solving the highest-mark or highest-risk parts first.",
      "Use the final hour for formatting, upload checks, and a WhatsApp reminder confirmation.",
    ];
  }

  if (daysLeft <= 3) {
    return [
      `Day 1: Review ${topic} notes and split ${task} into 3 deliverable chunks.`,
      "Day 2: Finish the core work and mark doubts for quick faculty or peer help.",
      "Final day: Revise, test, format, and keep the 1-hour nudge active.",
    ];
  }

  return [
    `Today: Create a ${daysLeft}-day study lane for ${task} and finish the first 20%.`,
    "Middle days: Alternate concept revision with practice/application work.",
    "Last 24 hours: Keep only revision, checklist, upload, and calendar-confirmation work.",
  ];
}
