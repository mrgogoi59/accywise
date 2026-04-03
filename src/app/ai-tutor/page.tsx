import { TutorPanel } from "@/components/ai/tutor-panel";
import { StudentShell } from "@/components/layout/student-shell";
import { prisma } from "@/lib/prisma";
import { getSession, requireUser } from "@/lib/session";
import { getTutorSessions } from "@/services/ai-service";

export default async function AiTutorPage() {
  const user = await requireUser();
  const session = await getSession();
  const [sessions, chapters] = await Promise.all([
    getTutorSessions(user.id),
    prisma.chapter.findMany({
      select: { slug: true, title: true },
      orderBy: { order: "asc" },
    }),
  ]);

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <TutorPanel
        initialSessions={sessions.map((chatSession) => ({
          id: chatSession.id,
          title: chatSession.title,
          chapter: chatSession.chapter,
          messages: chatSession.messages
            .filter((message) => message.role !== "SYSTEM")
            .map((message) => ({
              id: message.id,
              role: message.role as "USER" | "ASSISTANT",
              content: message.content,
            })),
        }))}
        chapterOptions={chapters}
      />
    </StudentShell>
  );
}
