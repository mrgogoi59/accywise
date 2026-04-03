import Link from "next/link";

import { prisma } from "@/lib/prisma";
import { getSession, requireUser } from "@/lib/session";
import { StudentShell } from "@/components/layout/student-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function QuizzesPage() {
  const user = await requireUser();
  const session = await getSession();
  const quizzes = await prisma.quiz.findMany({
    include: {
      chapter: true,
      questions: true,
    },
    orderBy: {
      chapter: {
        order: "asc",
      },
    },
  });

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <div className="space-y-6">
        <section className="rounded-[36px] bg-white px-8 py-8 shadow-[0_20px_60px_rgba(17,35,51,0.06)]">
          <Badge>Assessment module</Badge>
          <h1 className="mt-4 text-4xl font-semibold">Chapter quizzes and concept checks</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted-ink)]">
            Use short concept checks to test whether the logic has really clicked before moving on.
          </p>
        </section>
        <section className="grid gap-6 lg:grid-cols-2">
          {quizzes.map((quiz) => (
            <Card key={quiz.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <Badge>{quiz.chapter?.title ?? "General"}</Badge>
                  <Badge>{quiz.questions.length} questions</Badge>
                </div>
                <CardTitle className="mt-4">{quiz.title}</CardTitle>
                <CardDescription>{quiz.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-[var(--muted-ink)]">
                  {quiz.durationMinutes} minute(s) · Pass target {quiz.passPercentage}%
                </p>
                <Button asChild>
                  <Link href={`/quizzes/${quiz.id}`}>Open quiz</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </StudentShell>
  );
}
