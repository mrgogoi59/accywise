import { describe, expect, it } from "vitest";

import { buildTutorUserPrompt } from "@/services/ai/prompts";

describe("buildTutorUserPrompt", () => {
  it("injects chapter context and the selected intent into the prompt", () => {
    const prompt = buildTutorUserPrompt({
      intent: "steps",
      chapterTitle: "Journal Entries",
      chapterSummary: "Translate transactions into proper journal format.",
      practiceScenario: "Purchased goods on credit from Meera Traders.",
      performanceSummary: "Weak area: reversing debit and credit.",
      message: "Show this step by step.",
    });

    expect(prompt).toContain("Intent: steps");
    expect(prompt).toContain("Current chapter: Journal Entries");
    expect(prompt).toContain("Task:");
  });
});
