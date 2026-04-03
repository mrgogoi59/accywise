import Link from "next/link";

import { StudentShell } from "@/components/layout/student-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { getSession, requireUser } from "@/lib/session";
import { getDashboardData } from "@/services/progress-service";
import { PerformanceCharts } from "@/components/progress/performance-charts";

export default async function DashboardPage() {
  const user = await requireUser();
  const session = await getSession();
  const dashboard = await getDashboardData(user.id);

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <div className="space-y-6">
        <section className="rounded-[36px] bg-[linear-gradient(135deg,rgba(31,122,116,0.95),rgba(18,33,47,0.96))] px-8 py-10 text-white">
          <Badge className="bg-white/10 text-white">Student dashboard</Badge>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl font-semibold">Welcome back, {user.name}.</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/74">
                Keep building confidence chapter by chapter. Your dashboard combines lessons, practice accuracy, recent activity, and what to study next.
              </p>
            </div>
            {dashboard.nextLesson ? (
              <Button asChild variant="secondary">
                <Link href={`/chapters/${dashboard.nextLesson.slug}`}>Continue with {dashboard.nextLesson.title}</Link>
              </Button>
            ) : null}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {dashboard.overviewCards.map((card) => (
            <Card key={card.label}>
              <CardContent className="space-y-3 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {card.label}
                </p>
                <p className="text-3xl font-semibold text-[var(--ink)]">{card.value}</p>
                <p className="text-sm leading-6 text-[var(--muted-ink)]">{card.helper}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <PerformanceCharts masteryData={dashboard.masteryData} quizTrend={dashboard.quizTrend} />

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <Badge>Recent activity</Badge>
              <CardTitle className="mt-3">What changed recently</CardTitle>
              <CardDescription>Track chapter milestones, quizzes, practice, and tutor usage.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {dashboard.recentActivity.length ? (
                dashboard.recentActivity.map((activity) => (
                  <div key={activity.id} className="rounded-2xl border border-[var(--line)] p-4">
                    <p className="font-semibold text-[var(--ink)]">{activity.title}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{activity.description}</p>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No activity yet"
                  description="Start with your first chapter or journal practice set to populate the dashboard."
                  ctaLabel="Browse chapters"
                  href="/chapters"
                />
              )}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <Badge>Recommended next</Badge>
                <CardTitle className="mt-3">Focus areas</CardTitle>
                <CardDescription>These recommendations refresh automatically from your recent performance.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dashboard.recommendations.map((recommendation) => (
                  <div key={recommendation.id} className="rounded-2xl border border-[var(--line)] p-4">
                    <p className="font-semibold text-[var(--ink)]">{recommendation.title}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{recommendation.description}</p>
                    <Button asChild variant="ghost" className="mt-3 px-0">
                      <Link href={recommendation.href}>Open recommendation</Link>
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Badge>Strength snapshot</Badge>
                <CardTitle className="mt-3">Strong vs weak topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">Strong areas</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {dashboard.strongAreas.map((topic) => (
                      <Badge key={topic}>{topic}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-700">Weak areas</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {dashboard.weakAreas.map((topic) => (
                      <span key={topic} className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </StudentShell>
  );
}
