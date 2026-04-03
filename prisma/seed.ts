import { randomUUID } from "node:crypto";

import { ChapterStatus, DifficultyLevel, Language, MessageRole, RecommendationStatus, UserRole } from "@prisma/client";

import { chapterSeeds } from "../src/content/chapters";
import { hashPassword } from "../src/lib/password";
import { prisma } from "../src/lib/prisma";

async function resetDatabase() {
  await prisma.quizAttemptAnswer.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.practiceAttempt.deleteMany();
  await prisma.practiceSession.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.chatSession.deleteMany();
  await prisma.chapterProgress.deleteMany();
  await prisma.recommendation.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.lessonSection.deleteMany();
  await prisma.journalPracticeItem.deleteMany();
  await prisma.chapter.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();
}

async function seedChapters() {
  for (const chapter of chapterSeeds) {
    await prisma.chapter.create({
      data: {
        slug: chapter.slug,
        title: chapter.title,
        summary: chapter.summary,
        overview: chapter.overview,
        boardFocus: chapter.boardFocus,
        classLevel: chapter.classLevel,
        order: chapter.order,
        estimatedMinutes: chapter.estimatedMinutes,
        featured: Boolean(chapter.featured),
        keyOutcomes: chapter.keyOutcomes,
        keyRules: chapter.keyRules,
        commonMistakes: chapter.commonMistakes,
        sections: {
          create: chapter.sections.map((section, index) => ({
            title: section.title,
            content: section.content,
            bulletPoints: section.bulletPoints,
            example: section.example ?? undefined,
            order: index + 1,
          })),
        },
        quizzes: {
          create: {
            title: chapter.quiz.title,
            description: chapter.quiz.description,
            durationMinutes: chapter.quiz.durationMinutes,
            passPercentage: chapter.quiz.passPercentage,
            questions: {
              create: chapter.quiz.questions.map((question, index) => ({
                type: question.type,
                prompt: question.prompt,
                options: question.options ?? undefined,
                correctOption: question.correctOption,
                acceptedAnswers: question.acceptedAnswers ?? undefined,
                explanation: question.explanation,
                hint: question.hint,
                difficulty: question.difficulty,
                tags: question.tags,
                order: index + 1,
              })),
            },
          },
        },
        practiceItems: {
          create: chapter.practiceItems.map((item, index) => ({
            title: item.title,
            scenario: item.scenario,
            difficulty: item.difficulty as DifficultyLevel,
            debitAccount: item.debitAccount,
            creditAccount: item.creditAccount,
            amount: item.amount,
            explanation: item.explanation,
            accountBreakdown: item.accountBreakdown,
            likelyConfusions: item.likelyConfusions,
            order: index + 1,
          })),
        },
      },
    });
  }
}

async function seedUsers() {
  const passwordHash = await hashPassword("Demo@1234");

  const [chapters, quizzes] = await Promise.all([
    prisma.chapter.findMany({ include: { practiceItems: true }, orderBy: { order: "asc" } }),
    prisma.quiz.findMany({ include: { questions: true, chapter: true } }),
  ]);

  const demoStudent = await prisma.user.create({
    data: {
      name: "Riya Sharma",
      email: "riya@demo.accywise.in",
      passwordHash,
      role: UserRole.STUDENT,
      classLevel: "Class 11",
      preferredLanguage: Language.ENGLISH,
    },
  });

  const secondStudent = await prisma.user.create({
    data: {
      name: "Arjun Das",
      email: "arjun@demo.accywise.in",
      passwordHash,
      role: UserRole.STUDENT,
      classLevel: "Class 12",
      preferredLanguage: Language.ENGLISH,
    },
  });

  await prisma.activityLog.createMany({
    data: [
      {
        userId: demoStudent.id,
        type: "SIGNUP",
        title: "Account created",
        description: "Riya joined AccyWise and completed the onboarding checklist.",
      },
      {
        userId: secondStudent.id,
        type: "SIGNUP",
        title: "Account created",
        description: "Arjun joined AccyWise and is ready to begin.",
      },
    ],
  });

  for (const chapter of chapters) {
    const baseCompletion = chapter.order <= 2 ? 100 : chapter.order === 3 ? 58 : 12;
    await prisma.chapterProgress.create({
      data: {
        userId: demoStudent.id,
        chapterId: chapter.id,
        status:
          chapter.order <= 2
            ? ChapterStatus.COMPLETED
            : chapter.order === 3
              ? ChapterStatus.IN_PROGRESS
              : ChapterStatus.NOT_STARTED,
        completionPercentage: baseCompletion,
        conceptConfidence: chapter.order <= 2 ? 82 : chapter.order === 3 ? 61 : 20,
        quizAverage: chapter.order <= 2 ? 84 : chapter.order === 3 ? 68 : 0,
        practiceAccuracy: chapter.order <= 2 ? 88 : chapter.order === 3 ? 64 : 0,
        weakAreas:
          chapter.order === 3
            ? ["nominal accounts", "income versus capital reasoning"]
            : chapter.order > 3
              ? ["posting confidence"]
              : [],
        strongAreas:
          chapter.order <= 2
            ? ["transaction analysis", "equation logic"]
            : chapter.order === 3
              ? ["identifying account type"]
              : [],
        lastActivityAt: new Date(),
        completedAt: chapter.order <= 2 ? new Date() : null,
      },
    });

    await prisma.chapterProgress.create({
      data: {
        userId: secondStudent.id,
        chapterId: chapter.id,
        status: ChapterStatus.NOT_STARTED,
        completionPercentage: 0,
        conceptConfidence: 0,
        quizAverage: 0,
        practiceAccuracy: 0,
      },
    });
  }

  const introQuiz = quizzes.find((quiz) => quiz.chapter?.slug === "introduction-to-accounting");
  const equationQuiz = quizzes.find((quiz) => quiz.chapter?.slug === "accounting-equation");

  if (introQuiz && equationQuiz) {
    const introAttempt = await prisma.quizAttempt.create({
      data: {
        quizId: introQuiz.id,
        userId: demoStudent.id,
        score: 3,
        percentage: 100,
        timeSpentSeconds: 220,
      },
    });

    await prisma.quizAttemptAnswer.createMany({
      data: introQuiz.questions.map((question) => ({
        attemptId: introAttempt.id,
        questionId: question.id,
        selectedOption: question.correctOption ?? undefined,
        textAnswer: (question.acceptedAnswers as string[] | null)?.[0],
        isCorrect: true,
        explanationShown: question.explanation,
      })),
    });

    const equationAttempt = await prisma.quizAttempt.create({
      data: {
        quizId: equationQuiz.id,
        userId: demoStudent.id,
        score: 2,
        percentage: 67,
        timeSpentSeconds: 280,
      },
    });

    await prisma.quizAttemptAnswer.createMany({
      data: equationQuiz.questions.map((question, index) => ({
        attemptId: equationAttempt.id,
        questionId: question.id,
        selectedOption: index === 2 ? undefined : question.correctOption ?? undefined,
        textAnswer:
          index === 2
            ? "drawings reduce owner's claim"
            : (question.acceptedAnswers as string[] | null)?.[0],
        isCorrect: index !== 1,
        explanationShown: question.explanation,
      })),
    });
  }

  const rulesChapter = chapters.find((chapter) => chapter.slug === "rules-of-debit-and-credit");
  const journalChapter = chapters.find((chapter) => chapter.slug === "journal-entries");
  const session = await prisma.practiceSession.create({
    data: {
      userId: demoStudent.id,
      focusChapterId: journalChapter?.id,
      endedAt: new Date(),
    },
  });

  if (rulesChapter?.practiceItems[0] && journalChapter?.practiceItems[0]) {
    await prisma.practiceAttempt.createMany({
      data: [
        {
          sessionId: session.id,
          itemId: rulesChapter.practiceItems[0].id,
          userId: demoStudent.id,
          submittedDebit: "Rent A/c",
          submittedCredit: "Cash A/c",
          submittedAmount: 12000,
          score: 100,
          correct: true,
          feedback:
            "Perfect. You identified rent as an expense and cash as the account going out.",
          likelyConfusion: null,
        },
        {
          sessionId: session.id,
          itemId: journalChapter.practiceItems[0].id,
          userId: demoStudent.id,
          submittedDebit: "Meera Traders A/c",
          submittedCredit: "Purchases A/c",
          submittedAmount: 18000,
          score: 30,
          correct: false,
          feedback:
            "You reversed the journal entry. Purchases should be debited because goods for resale are coming in, and the supplier should be credited because payment is due later.",
          likelyConfusion: "You treated the supplier as the receiver instead of the giver.",
        },
      ],
    });
  }

  const chatSession = await prisma.chatSession.create({
    data: {
      userId: demoStudent.id,
      chapterId: journalChapter?.id,
      title: "Why is Purchases debited in credit purchase?",
      lastIntent: "DOUBT",
    },
  });

  await prisma.chatMessage.createMany({
    data: [
      {
        sessionId: chatSession.id,
        role: MessageRole.USER,
        intent: "DOUBT",
        content: "Why is Purchases A/c debited when goods are bought on credit?",
      },
      {
        sessionId: chatSession.id,
        role: MessageRole.ASSISTANT,
        intent: "DOUBT",
        content:
          "Because the business is receiving goods for resale, the Purchases account increases. The supplier gives value on credit, so the supplier's account is credited.",
      },
    ],
  });

  await prisma.recommendation.createMany({
    data: [
      {
        userId: demoStudent.id,
        chapterId: journalChapter?.id,
        title: "Practice one more journal entry set",
        description:
          "Your weakest point is reversing debit and credit in credit purchases. A short practice round will tighten that logic quickly.",
        reason: "Recent practice shows reversal errors in supplier-based journal entries.",
        href: "/practice/journal-entries",
        priority: 1,
        status: RecommendationStatus.ACTIVE,
      },
      {
        userId: demoStudent.id,
        chapterId: rulesChapter?.id,
        title: "Revisit nominal account rules",
        description:
          "Spend 10 minutes on expenses and incomes so you stop second-guessing rent, salary, and commission entries.",
        reason: "Current confidence is lower on nominal account treatment.",
        href: "/chapters/rules-of-debit-and-credit",
        priority: 2,
        status: RecommendationStatus.ACTIVE,
      },
      {
        userId: secondStudent.id,
        title: "Start with the accounting equation",
        description:
          "Build confidence early by learning how every transaction keeps the business balanced.",
        reason: "No learning activity yet, so the strongest starting point is the core logic chapter.",
        href: "/chapters/accounting-equation",
        priority: 1,
        status: RecommendationStatus.ACTIVE,
      },
    ],
  });

  await prisma.activityLog.createMany({
    data: [
      {
        userId: demoStudent.id,
        type: "QUIZ_COMPLETED",
        title: "Completed Accounting Equation quiz",
        description: "Scored 67% and needs another pass on drawings and expense impact.",
        meta: { percentage: 67 },
      },
      {
        userId: demoStudent.id,
        type: "PRACTICE_COMPLETED",
        title: "Finished journal practice set",
        description: "Handled rent correctly and needs work on credit purchase entries.",
        meta: { accuracy: 65 },
      },
      {
        userId: demoStudent.id,
        type: "CHAT_STARTED",
        title: "Asked the AI tutor about credit purchases",
        description: "Focused on why Purchases A/c is debited in a credit transaction.",
      },
    ],
  });

  await prisma.passwordResetToken.create({
    data: {
      userId: demoStudent.id,
      token: randomUUID(),
      expiresAt: new Date(Date.now() + 1000 * 60 * 30),
    },
  });
}

async function main() {
  await resetDatabase();
  await seedChapters();
  await seedUsers();
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
