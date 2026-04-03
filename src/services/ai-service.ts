import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions/completions";

import { getEnv } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { getPerformanceSnapshot } from "@/services/progress-service";
import { ACCOUNTANCY_TUTOR_SYSTEM_PROMPT, buildSuggestedPrompts, buildTutorUserPrompt } from "@/services/ai/prompts";

type ChatIntent = "doubt" | "simplify" | "example" | "steps" | "mistake" | "recommendation";

function getOpenAIClient() {
  const env = getEnv();

  if (!env.OPENAI_API_KEY) {
    return null;
  }

  return new OpenAI({
    apiKey: env.OPENAI_API_KEY,
  });
}

export async function sendTutorMessage(input: {
  userId: string;
  sessionId?: string;
  chapterSlug?: string;
  practiceItemId?: string;
  intent: ChatIntent;
  message: string;
}) {
  const [chapter, practiceItem, performance] = await Promise.all([
    input.chapterSlug
      ? prisma.chapter.findUnique({
          where: { slug: input.chapterSlug },
        })
      : Promise.resolve(null),
    input.practiceItemId
      ? prisma.journalPracticeItem.findUnique({
          where: { id: input.practiceItemId },
        })
      : Promise.resolve(null),
    getPerformanceSnapshot(input.userId),
  ]);

  let session =
    (input.sessionId
      ? await prisma.chatSession.findFirst({
          where: {
            id: input.sessionId,
            userId: input.userId,
          },
        })
      : null) ??
    (await prisma.chatSession.create({
      data: {
        userId: input.userId,
        chapterId: chapter?.id,
        practiceItemId: practiceItem?.id,
        title: input.message.slice(0, 72),
        lastIntent: input.intent.toUpperCase() as never,
      },
    }));

  await prisma.chatMessage.create({
    data: {
      sessionId: session.id,
      role: "USER",
      content: input.message,
      intent: input.intent.toUpperCase() as never,
    },
  });

  const performanceSummary = `Completed ${performance.chaptersCompleted} chapters. Practice accuracy ${Math.round(performance.practiceAccuracy)}%. Weak areas: ${performance.weakAreas.join(", ") || "none identified yet"}.`;

  const recentMessages = await prisma.chatMessage.findMany({
    where: { sessionId: session.id },
    orderBy: { createdAt: "asc" },
    take: 8,
  });

  const client = getOpenAIClient();
  let responseText =
    "AI tutor is not connected yet. Add OPENAI_API_KEY to enable chapter-aware doubt solving. You can still keep learning through chapters, quizzes, and journal practice.";

  if (client) {
    const messages: ChatCompletionMessageParam[] = [
      {
        role: "system",
        content: ACCOUNTANCY_TUTOR_SYSTEM_PROMPT,
      },
      ...recentMessages.map(
        (message): ChatCompletionMessageParam => ({
          role: message.role === "ASSISTANT" ? "assistant" : "user",
          content: message.content,
        })
      ),
      {
        role: "user",
        content: buildTutorUserPrompt({
          chapterTitle: chapter?.title,
          chapterSummary: chapter?.summary,
          practiceScenario: practiceItem?.scenario,
          performanceSummary,
          message: input.message,
          intent: input.intent,
        }),
      },
    ];

    const completion = await client.chat.completions.create({
      model: getEnv().OPENAI_MODEL,
      temperature: 0.4,
      messages,
    });

    responseText =
      completion.choices[0]?.message?.content?.trim() ??
      "I could not generate a tutor response this time. Please try asking the same doubt again in simpler words.";
  }

  const assistantMessage = await prisma.chatMessage.create({
    data: {
      sessionId: session.id,
      role: "ASSISTANT",
      content: responseText,
      intent: input.intent.toUpperCase() as never,
    },
  });

  session = await prisma.chatSession.update({
    where: { id: session.id },
    data: {
      lastIntent: input.intent.toUpperCase() as never,
      updatedAt: new Date(),
    },
  });

  return {
    sessionId: session.id,
    message: assistantMessage.content,
    suggestions: buildSuggestedPrompts(chapter?.title),
  };
}

export async function getTutorSessions(userId: string) {
  return prisma.chatSession.findMany({
    where: { userId },
    include: {
      chapter: true,
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { updatedAt: "desc" },
  });
}
