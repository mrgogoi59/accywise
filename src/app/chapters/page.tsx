import Link from "next/link";

import { StudentShell } from "@/components/layout/student-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { getSession, requireUser } from "@/lib/session";
import { getChaptersForUser } from "@/services/content-service";

export default async function ChaptersPage() {
  const user = await requireUser();
  const session = await getSession();
  const chapters = await getChaptersForUser(user.id);

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <div className="space-y-6">
        <section className="rounded-[36px] bg-white px-8 py-8 shadow-[0_20px_60px_rgba(17,35,51,0.06)]">
          <Badge>Chapter learning</Badge>
          <h1 className="mt-4 text-4xl font-semibold">Build accountancy chapter by chapter.</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted-ink)]">
            Each chapter includes concept explanations, key rules, common mistakes, a quick quiz, and an AI panel that stays tied to the current topic.
          </p>
        </section>
        <section className="grid gap-6 lg:grid-cols-2">
          {chapters.map((chapter) => (
            <Card key={chapter.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <Badge>{chapter.classLevel}</Badge>
                  <Badge>{chapter.progress?.status ?? "NOT_STARTED"}</Badge>
                </div>
                <CardTitle className="mt-4">{chapter.title}</CardTitle>
                <CardDescription>{chapter.summary}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-[var(--muted-ink)]">
                    <span>Progress</span>
                    <span>{chapter.progress?.completionPercentage ?? 0}%</span>
                  </div>
                  <ProgressBar value={chapter.progress?.completionPercentage ?? 0} />
                </div>
                <div className="grid gap-3 text-sm text-[var(--muted-ink)] md:grid-cols-3">
                  <p>{chapter.estimatedMinutes} min</p>
                  <p>{chapter.quizzes.length} quiz</p>
                  <p>{chapter.practiceItems.length} practice item(s)</p>
                </div>
                <Button asChild>
                  <Link href={`/chapters/${chapter.slug}`}>Open chapter</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </StudentShell>
  );
}
