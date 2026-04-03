import { JournalTrainer } from "@/components/practice/journal-trainer";
import { StudentShell } from "@/components/layout/student-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getSession, requireUser } from "@/lib/session";
import { getPracticeCatalogue } from "@/services/content-service";

export default async function PracticePage() {
  const user = await requireUser();
  const session = await getSession();
  const { items, recentAttempts } = await getPracticeCatalogue(user.id);

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <div className="space-y-6">
        <Card className="overflow-hidden">
          <CardContent className="space-y-4 p-8">
            <Badge>Practice trainer</Badge>
            <h1 className="text-4xl font-semibold">Journal entries with real feedback</h1>
            <p className="max-w-3xl text-sm leading-7 text-[var(--muted-ink)]">
              Each attempt is checked deterministically so you see exactly which account is wrong, whether you reversed the entry, and how the correct format should look.
            </p>
          </CardContent>
        </Card>
        <JournalTrainer
          items={items.map((item) => ({
            id: item.id,
            title: item.title,
            scenario: item.scenario,
            difficulty: item.difficulty,
            chapter: item.chapter,
          }))}
          recentAttempts={recentAttempts.map((attempt) => ({
            id: attempt.id,
            score: attempt.score,
            correct: attempt.correct,
            feedback: attempt.feedback,
            createdAt: attempt.createdAt.toISOString(),
            item: attempt.item,
          }))}
        />
      </div>
    </StudentShell>
  );
}
