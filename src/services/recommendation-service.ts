import type { ChapterProgress } from "@prisma/client";

import { prisma } from "@/lib/prisma";

type GeneratedRecommendation = {
  chapterId?: string;
  title: string;
  description: string;
  reason: string;
  href: string;
  priority: number;
};

export function deriveRecommendations(
  progress: ChapterProgress[],
  chapters: { id: string; slug: string; title: string }[]
) {
  const ranked: GeneratedRecommendation[] = [];
  const weakChapter = [...progress]
    .filter((item) => item.practiceAccuracy < 70 || item.quizAverage < 70)
    .sort((a, b) => (a.practiceAccuracy + a.quizAverage) - (b.practiceAccuracy + b.quizAverage))[0];

  if (weakChapter) {
    const chapter = chapters.find((item) => item.id === weakChapter.chapterId);

    if (chapter) {
      ranked.push({
        chapterId: chapter.id,
        title: `Rebuild ${chapter.title}`,
        description:
          "Your recent results show a gap in confidence here. Revisit the chapter, then attempt one focused practice set.",
        reason: "Recent performance dipped below the target mastery range.",
        href: `/chapters/${chapter.slug}`,
        priority: 1,
      });
    }
  }

  const nextChapter = chapters.find(
    (chapter) =>
      chapter.id !== weakChapter?.chapterId &&
      !progress.some((item) => item.chapterId === chapter.id && item.status === "COMPLETED")
  );

  if (nextChapter) {
    ranked.push({
      chapterId: nextChapter.id,
      title: `Continue with ${nextChapter.title}`,
      description:
        "This is the cleanest next step in the syllabus, and it builds directly on what you have already covered.",
      reason: "The next uncompleted chapter is the best momentum-preserving lesson.",
      href: `/chapters/${nextChapter.slug}`,
      priority: 2,
    });
  }

  ranked.push({
    title: "Take a short journal-entry drill",
    description:
      "Five minutes of journal practice usually sharpens debit-credit logic faster than passive reading alone.",
    reason: "Frequent retrieval practice improves confidence in account selection and entry structure.",
    href: "/practice/journal-entries",
    priority: 3,
  });

  return ranked.slice(0, 3);
}

export async function syncRecommendations(userId: string) {
  const [chapters, progress] = await Promise.all([
    prisma.chapter.findMany({
      select: { id: true, slug: true, title: true },
      orderBy: { order: "asc" },
    }),
    prisma.chapterProgress.findMany({
      where: { userId },
    }),
  ]);

  const recommendations = deriveRecommendations(progress, chapters);

  await prisma.recommendation.deleteMany({
    where: { userId },
  });

  if (!recommendations.length) {
    return [];
  }

  await prisma.recommendation.createMany({
    data: recommendations.map((recommendation) => ({
      userId,
      chapterId: recommendation.chapterId,
      title: recommendation.title,
      description: recommendation.description,
      reason: recommendation.reason,
      href: recommendation.href,
      priority: recommendation.priority,
      status: "ACTIVE",
    })),
  });

  return prisma.recommendation.findMany({
    where: { userId, status: "ACTIVE" },
    orderBy: { priority: "asc" },
  });
}
