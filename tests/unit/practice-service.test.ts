import { describe, expect, it } from "vitest";

import { evaluateJournalEntry } from "@/services/practice-service";

const baseItem = {
  id: "item_1",
  chapterId: "chapter_1",
  title: "Credit purchase",
  scenario: "Purchased goods worth Rs. 18,000 on credit from Meera Traders.",
  difficulty: "MEDIUM",
  debitAccount: "Purchases A/c",
  creditAccount: "Meera Traders A/c",
  amount: 18000,
  explanation: "Purchases come in and supplier becomes payable.",
  accountBreakdown: {
    debit: {
      name: "Purchases A/c",
      type: "Trading",
      reason: "Goods for resale are acquired by the business.",
    },
    credit: {
      name: "Meera Traders A/c",
      type: "Creditor",
      reason: "The supplier is yet to be paid.",
    },
  },
  likelyConfusions: ["You reversed the entry.", "You mixed up the supplier treatment."],
} as const;

describe("evaluateJournalEntry", () => {
  it("returns a fully correct result when the student entry matches exactly", () => {
    const result = evaluateJournalEntry(baseItem as never, {
      debitAccount: "Purchases A/c",
      creditAccount: "Meera Traders A/c",
      amount: 18000,
    });

    expect(result.correct).toBe(true);
    expect(result.score).toBe(100);
    expect(result.correctEntry.debitAccount).toBe("Purchases A/c");
  });

  it("detects reversed entries and explains the likely confusion", () => {
    const result = evaluateJournalEntry(baseItem as never, {
      debitAccount: "Meera Traders A/c",
      creditAccount: "Purchases A/c",
      amount: 18000,
    });

    expect(result.correct).toBe(false);
    expect(result.breakdown.reversed).toBe(true);
    expect(result.likelyConfusion).toContain("reversed");
  });
});
