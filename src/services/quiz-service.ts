import { ChapterStatus, QuizQuestionType } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { normalizeAnswer } from "@/lib/utils";

function checkShortAnswer(expected: string[], received?: string) {
  if (!received) {
    return false;
  }

  const normalizedReceived = normalizeAnswer(received);

  return expected.some((answer) => normalizedReceived.includes(normalizeAnswer(answer)));
}

export async function submitQuizAttempt(
  userId: string,
  quizId: string,
  answers: { questionId: string; selectedOption?: string; textAnswer?: string }[]
) {
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: {
      chapter: true,
      questions: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!quiz) {
    throw new Error("Quiz not found.");
  }

  const evaluation = quiz.questions.map((question) => {
    const answer = answers.find((entry) => entry.questionId === question.id);

    const isCorrect =
      question.type === QuizQuestionType.MCQ
        ? answer?.selectedOption === question.correctOption
        : checkShortAnswer((question.acceptedAnswers as string[] | null) ?? [], answer?.textAnswer);

    return {
      question,
      answer,
      isCorrect,
    };
  });

  const score = evaluation.filter((item) => item.isCorrect).length;
  const percentage = Math.round((score / Math.max(quiz.questions.length, 1)) * 100);

  const attempt = await prisma.quizAttempt.create({
    data: {
      quizId,
      userId,
      score,
      percentage,
    },
  });

  await prisma.quizAttemptAnswer.createMany({
    data: evaluation.map((item) => ({
      attemptId: attempt.id,
      questionId: item.question.id,
      selectedOption: item.answer?.selectedOption,
      textAnswer: item.answer?.textAnswer,
      isCorrect: item.isCorrect,
      explanationShown: item.question.explanation,
    })),
  });

  if (quiz.chapterId) {
    const chapterAttempts = await prisma.quizAttempt.findMany({
      where: {
        userId,
        quiz: {
          chapterId: quiz.chapterId,
        },
      },
      select: {
        percentage: true,
      },
    });

    const average =
      chapterAttempts.reduce((sum, item) => sum + item.percentage, 0) /
      Math.max(chapterAttempts.length, 1);

    await prisma.chapterProgress.upsert({
      where: {
        userId_chapterId: {
          userId,
          chapterId: quiz.chapterId,
        },
      },
      update: {
        status: percentage >= 70 ? ChapterStatus.COMPLETED : ChapterStatus.IN_PROGRESS,
        quizAverage: average,
        completionPercentage: percentage >= 70 ? 100 : Math.max(45, percentage),
        completedAt: percentage >= 70 ? new Date() : null,
        lastActivityAt: new Date(),
      },
      create: {
        userId,
        chapterId: quiz.chapterId,
        status: percentage >= 70 ? ChapterStatus.COMPLETED : ChapterStatus.IN_PROGRESS,
        quizAverage: average,
        completionPercentage: percentage >= 70 ? 100 : Math.max(45, percentage),
        completedAt: percentage >= 70 ? new Date() : null,
        lastActivityAt: new Date(),
      },
    });
  }

  await prisma.activityLog.create({
    data: {
      userId,
      type: "QUIZ_COMPLETED",
      title: `Completed ${quiz.title}`,
      description: `Scored ${percentage}% on the quiz.`,
      meta: {
        score,
        totalQuestions: quiz.questions.length,
      },
    },
  });

  return {
    attemptId: attempt.id,
    score,
    percentage,
    breakdown: evaluation.map((item) => ({
      questionId: item.question.id,
      prompt: item.question.prompt,
      isCorrect: item.isCorrect,
      explanation: item.question.explanation,
      correctOption: item.question.correctOption,
      acceptedAnswers: item.question.acceptedAnswers,
      selectedOption: item.answer?.selectedOption,
      textAnswer: item.answer?.textAnswer,
    })),
  };
}
