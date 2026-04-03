import { notFound } from "next/navigation";

import { QuizPlayer } from "@/components/quizzes/quiz-player";
import { StudentShell } from "@/components/layout/student-shell";
import { getSession, requireUser } from "@/lib/session";
import { getQuizById } from "@/services/content-service";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function QuizDetailPage({ params }: PageProps) {
  const user = await requireUser();
  const session = await getSession();
  const { id } = await params;
  const quiz = await getQuizById(id);

  if (!quiz) {
    notFound();
  }

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <QuizPlayer
        quiz={{
          id: quiz.id,
          title: quiz.title,
          description: quiz.description,
          durationMinutes: quiz.durationMinutes,
          questions: quiz.questions.map((question) => ({
            id: question.id,
            prompt: question.prompt,
            type: question.type,
            options: (question.options as { label: string; value: string }[] | null) ?? null,
            explanation: question.explanation,
          })),
        }}
      />
    </StudentShell>
  );
}
