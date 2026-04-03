import { ChapterStatus, type JournalPracticeItem } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { formatCurrency, titleCase } from "@/lib/utils";

function normalizeAccountName(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function evaluateJournalEntry(
  item: JournalPracticeItem & {
    accountBreakdown: {
      debit: { name: string; type: string; reason: string };
      credit: { name: string; type: string; reason: string };
    };
    likelyConfusions: string[];
  },
  submission: {
    debitAccount: string;
    creditAccount: string;
    amount: number;
  }
) {
  const debitCorrect =
    normalizeAccountName(submission.debitAccount) === normalizeAccountName(item.debitAccount);
  const creditCorrect =
    normalizeAccountName(submission.creditAccount) === normalizeAccountName(item.creditAccount);
  const amountCorrect = submission.amount === item.amount;
  const reversed =
    normalizeAccountName(submission.debitAccount) === normalizeAccountName(item.creditAccount) &&
    normalizeAccountName(submission.creditAccount) === normalizeAccountName(item.debitAccount);

  const score = Math.max(
    0,
    (debitCorrect ? 40 : 0) + (creditCorrect ? 40 : 0) + (amountCorrect ? 20 : 0)
  );

  const correct = debitCorrect && creditCorrect && amountCorrect;

  let likelyConfusion = "";

  if (reversed) {
    likelyConfusion = "You reversed the debit and credit sides.";
  } else if (!debitCorrect && !creditCorrect) {
    likelyConfusion = item.likelyConfusions[0] ?? "You may be mixing up the affected accounts.";
  } else if (!amountCorrect) {
    likelyConfusion = "Your logic is close, but the amount does not match the transaction.";
  } else if (!debitCorrect || !creditCorrect) {
    likelyConfusion = item.likelyConfusions[1] ?? "One side of the journal entry still needs correction.";
  }

  const feedback = correct
    ? `Correct. ${item.accountBreakdown.debit.name} is debited because ${item.accountBreakdown.debit.reason} ${item.accountBreakdown.credit.name} is credited because ${item.accountBreakdown.credit.reason}`
    : `${item.accountBreakdown.debit.name} should be debited because ${item.accountBreakdown.debit.reason} ${item.accountBreakdown.credit.name} should be credited because ${item.accountBreakdown.credit.reason}`;

  return {
    correct,
    score,
    likelyConfusion,
    feedback,
    breakdown: {
      debitCorrect,
      creditCorrect,
      amountCorrect,
      reversed,
    },
    correctEntry: {
      debitAccount: item.debitAccount,
      creditAccount: item.creditAccount,
      amount: item.amount,
      formatted: `${titleCase(item.debitAccount)} Dr. ${formatCurrency(item.amount)} / To ${titleCase(item.creditAccount)} ${formatCurrency(item.amount)}`,
    },
  };
}

export async function submitPracticeAttempt(userId: string, input: {
  itemId: string;
  debitAccount: string;
  creditAccount: string;
  amount: number;
}) {
  const item = await prisma.journalPracticeItem.findUnique({
    where: { id: input.itemId },
  });

  if (!item) {
    throw new Error("Practice item not found.");
  }

  const evaluation = evaluateJournalEntry(
    item as JournalPracticeItem & {
      accountBreakdown: {
        debit: { name: string; type: string; reason: string };
        credit: { name: string; type: string; reason: string };
      };
      likelyConfusions: string[];
    },
    input
  );

  const session =
    (await prisma.practiceSession.findFirst({
      where: { userId, endedAt: null },
      orderBy: { startedAt: "desc" },
    })) ??
    (await prisma.practiceSession.create({
      data: {
        userId,
        focusChapterId: item.chapterId,
      },
    }));

  const attempt = await prisma.practiceAttempt.create({
    data: {
      sessionId: session.id,
      itemId: item.id,
      userId,
      submittedDebit: input.debitAccount,
      submittedCredit: input.creditAccount,
      submittedAmount: input.amount,
      score: evaluation.score,
      correct: evaluation.correct,
      feedback: evaluation.feedback,
      likelyConfusion: evaluation.likelyConfusion || null,
    },
  });

  if (item.chapterId) {
    const chapterAttempts = await prisma.practiceAttempt.findMany({
      where: {
        userId,
        item: {
          chapterId: item.chapterId,
        },
      },
      select: {
        correct: true,
      },
    });

    const accuracy =
      chapterAttempts.filter((chapterAttempt) => chapterAttempt.correct).length /
      Math.max(chapterAttempts.length, 1);

    await prisma.chapterProgress.upsert({
      where: {
        userId_chapterId: {
          userId,
          chapterId: item.chapterId,
        },
      },
      update: {
        status: accuracy > 0 ? ChapterStatus.IN_PROGRESS : ChapterStatus.NOT_STARTED,
        practiceAccuracy: accuracy * 100,
        completionPercentage: Math.min(100, Math.round(accuracy * 60) + 20),
        lastActivityAt: new Date(),
      },
      create: {
        userId,
        chapterId: item.chapterId,
        status: ChapterStatus.IN_PROGRESS,
        practiceAccuracy: accuracy * 100,
        completionPercentage: 30,
        lastActivityAt: new Date(),
      },
    });
  }

  await prisma.activityLog.create({
    data: {
      userId,
      type: "PRACTICE_COMPLETED",
      title: `Attempted ${item.title}`,
      description: evaluation.correct
        ? "Solved the journal entry correctly with clear debit-credit logic."
        : "Attempted a journal entry and received targeted feedback on the mistake.",
      meta: {
        score: evaluation.score,
        itemTitle: item.title,
      },
    },
  });

  return {
    attemptId: attempt.id,
    ...evaluation,
  };
}
