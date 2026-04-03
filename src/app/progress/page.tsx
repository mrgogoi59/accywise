import { StudentShell } from "@/components/layout/student-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PerformanceCharts } from "@/components/progress/performance-charts";
import { ProgressBar } from "@/components/ui/progress-bar";
import { getSession, requireUser } from "@/lib/session";
import { getDashboardData } from "@/services/progress-service";

export default async function ProgressPage() {
  const user = await requireUser();
  const session = await getSession();
  const progress = await getDashboardData(user.id);

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-4 p-8">
            <Badge>Progress tracking</Badge>
            <h1 className="text-4xl font-semibold">See your growth chapter by chapter.</h1>
            <p className="max-w-3xl text-sm leading-7 text-[var(--muted-ink)]">
              Track chapter completion, quiz performance, practice accuracy, and the overall exam-readiness signal in one place.
            </p>
          </CardContent>
        </Card>

        <PerformanceCharts masteryData={progress.masteryData} quizTrend={progress.quizTrend} />

        <Card>
          <CardHeader>
            <CardTitle>Chapter progress breakdown</CardTitle>
            <CardDescription>Use this table to decide which chapter should be revised next.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {progress.masteryData.map((item) => (
              <div key={item.chapter} className="rounded-2xl border border-[var(--line)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--ink)]">{item.chapter}</p>
                    <p className="text-sm text-[var(--muted-ink)]">
                      Quiz average {item.quizAverage}% · Practice {item.practiceAccuracy}%
                    </p>
                  </div>
                  <Badge>{item.completion}% complete</Badge>
                </div>
                <div className="mt-4">
                  <ProgressBar value={item.completion} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </StudentShell>
  );
}
