import { prisma } from "@/lib/prisma";

export async function getChaptersForUser(userId?: string) {
  const [chapters, progress] = await Promise.all([
    prisma.chapter.findMany({
      include: {
        quizzes: {
          select: { id: true, title: true },
        },
        practiceItems: {
          select: { id: true },
        },
      },
      orderBy: { order: "asc" },
    }),
    userId
      ? prisma.chapterProgress.findMany({
          where: { userId },
        })
      : Promise.resolve([]),
  ]);

  return chapters.map((chapter) => {
    const chapterProgress = progress.find((item) => item.chapterId === chapter.id);

    return {
      ...chapter,
      progress: chapterProgress,
    };
  });
}

export async function getChapterBySlug(slug: string, userId?: string) {
  const chapter = await prisma.chapter.findUnique({
    where: { slug },
    include: {
      sections: {
        orderBy: { order: "asc" },
      },
      quizzes: {
        include: {
          questions: {
            orderBy: { order: "asc" },
          },
        },
      },
      practiceItems: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!chapter) {
    return null;
  }

  const progress = userId
    ? await prisma.chapterProgress.findUnique({
        where: {
          userId_chapterId: {
            userId,
            chapterId: chapter.id,
          },
        },
      })
    : null;

  return {
    ...chapter,
    progress,
  };
}

export async function getQuizById(id: string) {
  return prisma.quiz.findUnique({
    where: { id },
    include: {
      chapter: true,
      questions: {
        orderBy: { order: "asc" },
      },
    },
  });
}

export async function getPracticeCatalogue(userId: string) {
  const [items, recentAttempts] = await Promise.all([
    prisma.journalPracticeItem.findMany({
      include: {
        chapter: true,
      },
      orderBy: [{ chapterId: "asc" }, { order: "asc" }],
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

  return {
    items,
    recentAttempts,
  };
}

export async function markChapterCompleted(userId: string, slug: string) {
  const chapter = await prisma.chapter.findUnique({
    where: { slug },
  });

  if (!chapter) {
    throw new Error("Chapter not found.");
  }

  const progress = await prisma.chapterProgress.upsert({
    where: {
      userId_chapterId: {
        userId,
        chapterId: chapter.id,
      },
    },
    update: {
      status: "COMPLETED",
      completionPercentage: 100,
      completedAt: new Date(),
      lastActivityAt: new Date(),
      conceptConfidence: {
        increment: 5,
      },
    },
    create: {
      userId,
      chapterId: chapter.id,
      status: "COMPLETED",
      completionPercentage: 100,
      completedAt: new Date(),
      lastActivityAt: new Date(),
      conceptConfidence: 60,
    },
  });

  await prisma.activityLog.create({
    data: {
      userId,
      type: "CHAPTER_COMPLETED",
      title: `Completed ${chapter.title}`,
      description: "Marked the chapter as complete and ready for revision.",
      meta: { chapterSlug: slug },
    },
  });

  return progress;
}
