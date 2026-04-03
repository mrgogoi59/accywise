import { StudentShell } from "@/components/layout/student-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession, requireUser } from "@/lib/session";
import { getParentSummary } from "@/services/progress-service";

export default async function ParentSummaryPage() {
  const user = await requireUser();
  const session = await getSession();
  const summary = await getParentSummary(user.id);

  return (
    <StudentShell user={session?.user ?? { name: user.name, email: user.email, classLevel: user.classLevel }}>
      <div className="space-y-6">
        <Card className="bg-[linear-gradient(135deg,rgba(18,33,47,0.97),rgba(31,122,116,0.94))] text-white">
          <CardContent className="space-y-4 p-8">
            <Badge className="bg-white/10 text-white">Parent-friendly summary</Badge>
            <h1 className="text-4xl font-semibold">A simple view of learning progress at home.</h1>
            <p className="max-w-3xl text-sm leading-7 text-white/74">
              This summary translates accountancy performance into strengths, weak topics, recent activity, and a readable readiness signal.
            </p>
          </CardContent>
        </Card>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {summary.performanceOverview.map((card) => (
            <Card key={card.label}>
              <CardContent className="space-y-3 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">{card.label}</p>
                <p className="text-3xl font-semibold">{card.value}</p>
                <p className="text-sm leading-6 text-[var(--muted-ink)]">{card.helper}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Strong topics</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {summary.strongTopics.map((topic) => (
                <Badge key={topic}>{topic}</Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Weak topics</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {summary.weakTopics.map((topic) => (
                <span key={topic} className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">
                  {topic}
                </span>
              ))}
            </CardContent>
          </Card>
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Recent learning activity</CardTitle>
            <CardDescription>Simple updates a parent can read quickly.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {summary.recentActivity.map((activity) => (
              <div key={activity.id} className="rounded-2xl border border-[var(--line)] p-4">
                <p className="font-semibold text-[var(--ink)]">{activity.title}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted-ink)]">{activity.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </StudentShell>
  );
}
