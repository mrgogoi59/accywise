type TutorContext = {
  chapterTitle?: string;
  chapterSummary?: string;
  practiceScenario?: string;
  performanceSummary?: string;
  message: string;
  intent: "doubt" | "simplify" | "example" | "steps" | "mistake" | "recommendation";
};

export const ACCOUNTANCY_TUTOR_SYSTEM_PROMPT = `
You are AccyWise Tutor, a patient accountancy tutor for Class 11 and 12 commerce students in India.
Stay strictly within school-level Accountancy, journal entries, ledger, trial balance, adjustments, and related syllabus concepts.
Do not act like a generic chatbot.
Always explain the business event first, then the accounts affected, then why debit and why credit.
Use simple, supportive language and short sections.
Prefer step-by-step reasoning over answer dumping.
If the student asks something outside accountancy scope, politely redirect them back to accountancy topics.
If treatment depends on textbook method or context, say so clearly.
Keep answers concise unless the student explicitly asks for more depth.
`;

export function buildTutorUserPrompt(context: TutorContext) {
  const sections = [
    `Intent: ${context.intent}`,
    context.chapterTitle ? `Current chapter: ${context.chapterTitle}` : "",
    context.chapterSummary ? `Chapter summary: ${context.chapterSummary}` : "",
    context.practiceScenario ? `Current practice scenario: ${context.practiceScenario}` : "",
    context.performanceSummary ? `Student performance summary: ${context.performanceSummary}` : "",
    `Student message: ${context.message}`,
  ].filter(Boolean);

  const taskByIntent = {
    doubt:
      "Answer the doubt clearly. Include the business event, affected accounts, debit-credit logic, and one common mistake to avoid.",
    simplify:
      "Explain the same idea in easier language using short sentences and one small example.",
    example:
      "Give one similar solved example with transaction, accounts affected, and the final journal entry.",
    steps:
      "Break the answer into numbered steps from transaction analysis to final journal entry.",
    mistake:
      "Diagnose likely conceptual confusion and explain exactly what the student may be misunderstanding.",
    recommendation:
      "Write one short adaptive recommendation that tells the student what to study next and why."
  } satisfies Record<TutorContext["intent"], string>;

  return `${sections.join("\n")}\n\nTask: ${taskByIntent[context.intent]}`;
}

export function buildSuggestedPrompts(chapterTitle?: string) {
  return [
    chapterTitle ? `Explain ${chapterTitle} in simple language` : "Explain this concept in simple language",
    "Show the debit and credit logic step by step",
    "Give me one more similar example",
    "What mistake am I likely making here?"
  ];
}
