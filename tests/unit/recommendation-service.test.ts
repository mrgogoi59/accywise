import { describe, expect, it } from "vitest";

import { deriveRecommendations } from "@/services/recommendation-service";

describe("deriveRecommendations", () => {
  it("prioritises weak chapters before the next untouched chapter", () => {
    const recommendations = deriveRecommendations(
      [
        {
          chapterId: "chapter_rules",
          quizAverage: 62,
          practiceAccuracy: 58,
          status: "IN_PROGRESS",
        },
        {
          chapterId: "chapter_intro",
          quizAverage: 88,
          practiceAccuracy: 91,
          status: "COMPLETED",
        },
      ] as never,
      [
        { id: "chapter_intro", slug: "introduction-to-accounting", title: "Introduction to Accounting" },
        { id: "chapter_rules", slug: "rules-of-debit-and-credit", title: "Rules of Debit and Credit" },
        { id: "chapter_journal", slug: "journal-entries", title: "Journal Entries" },
      ]
    );

    expect(recommendations[0]?.href).toBe("/chapters/rules-of-debit-and-credit");
    expect(recommendations[1]?.href).toBe("/chapters/journal-entries");
  });
});
