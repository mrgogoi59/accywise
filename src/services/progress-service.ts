import { prisma } from "@/lib/prisma";
import { formatPercentage } from "@/lib/utils";
import { syncRecommendations } from "@/services/recommendation-service";

function buildExamReadiness(score: number) {
  if (score >= 80) {
    return {
      label: "Board-ready",
      description: "Strong consistency across chapters, quizzes, and practice sets.",
      score,
    };
  }

  if (score >= 55) {
    return {
      label: "Building confidence",
      description: "Core understanding is forming well, but a few weak topics still need revision.",
      score,
    };
  }

  return {
    label: "Needs guided revision",
    description: "Foundational logic is still shaky. Focus on one chapter and one practice set at a time.",
    score,
  };
}

export async function getPerformanceSnapshot(userId: string) {
  const [progress, quizAttempts, practiceAttempts] = await Promise.all([
    prisma.chapterProgress.findMany({
      where: { userId },
      include: { chapter: true },
      orderBy: { chapter: { order: "asc" } },
    }),
    prisma.quizAttempt.findMany({
      where: { userId },
      include: { quiz: { include: { chapter: true } } },
      orderBy: { submittedAt: "desc" },
      take: 6,
    }),
    prisma.practiceAttempt.findMany({
      where: { userId },
      include: {
        item: {
          include: {
            chapter: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  const chaptersCompleted = progress.filter((item) => item.status === "COMPLETED").length;
  const practiceAccuracy =
    practiceAttempts.reduce((sum, item) => sum + item.score, 0) / Math.max(practiceAttempts.length, 1);
  const weakAreas = progress
    .filter((item) => item.quizAverage < 70 || item.practiceAccuracy < 70)
    .flatMap((item) => ((item.weakAreas as string[] | null) ?? [item.chapter.title]))
    .slice(0, 4);
  const strongAreas = progress
    .filter((item) => item.quizAverage >= 75 || item.practiceAccuracy >= 75)
    .flatMap((item) => ((item.strongAreas as string[] | null) ?? [item.chapter.title]))
    .slice(0, 4);

  const readinessScore = Math.round(
    progress.reduce((sum, item) => sum + item.completionPercentage, 0) / Math.max(progress.length, 1) * 0.4 +
      quizAttempts.reduce((sum, item) => sum + item.percentage, 0) / Math.max(quizAttempts.length, 1) * 0.35 +
      practiceAccuracy * 0.25
  );

  return {
    chaptersCompleted,
    practiceAccuracy,
    weakAreas,
    strongAreas,
    readiness: buildExamReadiness(readinessScore),
    progress,
    quizAttempts,
    practiceAttempts,
  };
}

export async function getDashboardData(userId: string) {
  await syncRecommendations(userId);

  const [snapshot, recentActivity, recommendations] = await Promise.all([
    getPerformanceSnapshot(userId),
    prisma.activityLog.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.recommendation.findMany({
      where: { userId, status: "ACTIVE" },
      orderBy: { priority: "asc" },
      take: 3,
    }),
  ]);

  const nextLesson =
    snapshot.progress.find((item) => item.status !== "COMPLETED")?.chapter ??
    snapshot.progress.at(-1)?.chapter ??
    null;

  return {
    overviewCards: [
      {
        label: "Chapters completed",
        value: `${snapshot.chaptersCompleted}`,
        helper: "Concept chapters fully reviewed",
      },
      {
        label: "Practice accuracy",
        value: formatPercentage(snapshot.practiceAccuracy),
        helper: "Journal-entry correctness across recent attempts",
      },
      {
        label: "Weak areas",
        value: `${snapshot.weakAreas.length}`,
        helper: "Topics that need guided revision",
      },
      {
        label: "Exam readiness",
        value: snapshot.readiness.label,
        helper: snapshot.readiness.description,
      },
    ],
    recentActivity,
    recommendations,
    nextLesson,
    masteryData: snapshot.progress.map((item) => ({
      chapter: item.chapter.title,
      completion: item.completionPercentage,
      quizAverage: Math.round(item.quizAverage),
      practiceAccuracy: Math.round(item.practiceAccuracy),
    })),
    quizTrend: snapshot.quizAttempts
      .slice()
      .reverse()
      .map((item) => ({
        label: item.quiz.chapter?.title ?? item.quiz.title,
        score: item.percentage,
      })),
    weakAreas: snapshot.weakAreas,
    strongAreas: snapshot.strongAreas,
    readiness: snapshot.readiness,
  };
}

export async function getParentSummary(userId: string) {
  const data = await getDashboardData(userId);

  return {
    performanceOverview: data.overviewCards,
    recentActivity: data.recentActivity,
    weakTopics: data.weakAreas,
    strongTopics: data.strongAreas,
    readiness: data.readiness,
    recommendations: data.recommendations,
  };
}
