import { notFound } from "next/navigation";

import { TutorPanel } from "@/components/ai/tutor-panel";
import { MarkCompleteButton } from "@/components/chapters/mark-complete-button";
import { StudentShell } from "@/components/layout/student-shell";
import { QuizPlayer } from "@/components/quizzes/quiz-player";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession, requireUser } from "@/lib/session";
import { getChapterBySlug } from "@/services/content-service";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ChapterDetailPage({ params }: PageProps) {
  const user = await requireUser();
  const session = await getSession();
  const { slug } = await params;
  const chapter = await getChapterBySlug(slug, user.id);

  if (!chapter) {
    notFound();
  }

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <div className="space-y-6">
        <section className="rounded-[36px] bg-white px-8 py-8 shadow-[0_20px_60px_rgba(17,35,51,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap gap-3">
                <Badge>{chapter.classLevel}</Badge>
                <Badge>{chapter.progress?.status ?? "NOT_STARTED"}</Badge>
              </div>
              <h1 className="mt-4 text-4xl font-semibold">{chapter.title}</h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--muted-ink)]">{chapter.overview}</p>
            </div>
            <MarkCompleteButton slug={chapter.slug} />
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Key rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {((chapter.keyRules as string[]) ?? []).map((rule) => (
                  <div key={rule} className="rounded-2xl bg-[var(--surface-soft)] p-4 text-sm leading-7 text-[var(--muted-ink)]">
                    {rule}
                  </div>
                ))}
              </CardContent>
            </Card>

            {chapter.sections.map((section) => {
              const example = section.example as
                | {
                    title: string;
                    narrative: string;
                    note?: string;
                  }
                | undefined;

              return (
                <Card key={section.id}>
                  <CardHeader>
                    <CardTitle>{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="prose-accy">
                    <p>{section.content}</p>
                    <ul>
                      {((section.bulletPoints as string[]) ?? []).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {example ? (
                      <div className="mt-5 rounded-[28px] bg-[var(--surface-soft)] p-5">
                        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                          {example.title}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">{example.narrative}</p>
                        {example.note ? <p className="mt-3 text-sm font-medium text-[var(--ink)]">{example.note}</p> : null}
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              );
            })}

            <Card>
              <CardHeader>
                <CardTitle>Common mistakes</CardTitle>
                <CardDescription>Use this list as a quick revision checkpoint before practice or exams.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {((chapter.commonMistakes as string[]) ?? []).map((mistake) => (
                  <div key={mistake} className="rounded-2xl border border-[var(--line)] p-4 text-sm leading-7 text-[var(--muted-ink)]">
                    {mistake}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {chapter.quizzes[0] ? (
              <QuizPlayer
                compact
                quiz={{
                  id: chapter.quizzes[0].id,
                  title: chapter.quizzes[0].title,
                  description: chapter.quizzes[0].description,
                  durationMinutes: chapter.quizzes[0].durationMinutes,
                  questions: chapter.quizzes[0].questions.map((question) => ({
                    id: question.id,
                    prompt: question.prompt,
                    type: question.type,
                    options: (question.options as { label: string; value: string }[] | null) ?? null,
                    explanation: question.explanation,
                  })),
                }}
              />
            ) : null}

            <TutorPanel
              compact
              initialSessions={[]}
              chapterOptions={[{ slug: chapter.slug, title: chapter.title }]}
              initialChapterSlug={chapter.slug}
            />

            <Card>
              <CardHeader>
                <CardTitle>Practice items in this chapter</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {chapter.practiceItems.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-[var(--line)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-[var(--ink)]">{item.title}</p>
                      <Badge>{item.difficulty}</Badge>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">{item.scenario}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </StudentShell>
  );
}
