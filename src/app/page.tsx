import Link from "next/link";
import { ArrowRight, BookOpen, BrainCircuit, GraduationCap, LineChart, ShieldCheck, Target } from "lucide-react";

import { MarketingFooter } from "@/components/layout/marketing-footer";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Chapter-wise concept learning",
    description: "Clear lessons on the accounting equation, debit-credit rules, journal entries, ledger, and trial balance.",
    icon: BookOpen,
  },
  {
    title: "AI tutor for syllabus doubts",
    description: "Ask topic-specific questions and get structured, student-friendly explanations with business-event logic.",
    icon: BrainCircuit,
  },
  {
    title: "Journal-entry practice trainer",
    description: "Receive deterministic checking, mistake diagnosis, and exact debit-credit reasoning on every attempt.",
    icon: Target,
  },
  {
    title: "Progress that feels actionable",
    description: "See weak topics, chapter completion, quiz scores, and recommended next steps in one clean dashboard.",
    icon: LineChart,
  },
];

const faqs = [
  {
    question: "Is this just a generic chatbot?",
    answer:
      "No. AccyWise is built around syllabus chapters, journal-entry logic, quiz evaluation, and accountancy-specific prompts that keep the AI on-topic."
  },
  {
    question: "Can parents understand the progress report?",
    answer:
      "Yes. The parent-friendly summary translates the student's activity into strong topics, weak topics, and an exam-readiness view."
  },
  {
    question: "Does it work for both Class 11 and 12 students?",
    answer:
      "The MVP is seeded with strong Class 11 foundations and is architected to expand cleanly into deeper Class 12 chapters and bilingual support."
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--ink)]">
      <MarketingNavbar />
      <main>
        <section className="section-grid">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-24">
            <div className="space-y-8">
              <Badge>AI-powered accountancy learning</Badge>
              <div className="space-y-6">
                <h1 className="display-font max-w-4xl text-5xl leading-[1.05] lg:text-7xl">
                  Make Accountancy feel logical, teachable, and less frightening.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[var(--muted-ink)]">
                  AccyWise helps Class 11 and 12 commerce students in India understand why an entry is passed, which accounts are affected, and how journal logic flows into ledger and trial balance.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/signup">
                    Start learning
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/login">Try the demo account</Link>
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Card className="border-none bg-white/70">
                  <CardContent className="p-5">
                    <p className="text-3xl font-semibold">Step-wise</p>
                    <p className="mt-2 text-sm text-[var(--muted-ink)]">Explanations that show why debit and credit happen.</p>
                  </CardContent>
                </Card>
                <Card className="border-none bg-white/70">
                  <CardContent className="p-5">
                    <p className="text-3xl font-semibold">Adaptive</p>
                    <p className="mt-2 text-sm text-[var(--muted-ink)]">Recommendations based on weak chapters and recent practice.</p>
                  </CardContent>
                </Card>
                <Card className="border-none bg-white/70">
                  <CardContent className="p-5">
                    <p className="text-3xl font-semibold">Parent-ready</p>
                    <p className="mt-2 text-sm text-[var(--muted-ink)]">Simple summaries that reduce confusion for home support.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <Card className="hero-panel overflow-hidden border-none text-white">
              <CardContent className="space-y-8 p-8 lg:p-10">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-white/12 bg-white/8 p-5">
                    <p className="text-sm text-white/70">Current chapter</p>
                    <p className="mt-2 text-2xl font-semibold">Rules of Debit and Credit</p>
                    <p className="mt-3 text-sm leading-6 text-white/75">
                      Explain with real business examples and common mistakes.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/12 bg-white/8 p-5">
                    <p className="text-sm text-white/70">Recommended next lesson</p>
                    <p className="mt-2 text-2xl font-semibold">Journal Entries</p>
                    <p className="mt-3 text-sm leading-6 text-white/75">
                      Your practice suggests you are ready to convert rules into entry format.
                    </p>
                  </div>
                </div>
                <div className="rounded-[28px] bg-white/96 p-6 text-[var(--ink)] shadow-2xl shadow-slate-950/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[var(--accent)]">AI tutor response</p>
                      <h3 className="mt-2 text-xl font-semibold">Why is Purchases A/c debited?</h3>
                    </div>
                    <ShieldCheck className="h-9 w-9 text-[var(--accent)]" />
                  </div>
                  <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--muted-ink)]">
                    <p>
                      In a credit purchase, the business receives goods first and pays later. The goods for resale increase, so Purchases A/c is debited.
                    </p>
                    <p>
                      The supplier is giving value to the business, so the supplier account is credited. That credit reminds us that payment is still due.
                    </p>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-3xl border border-white/12 bg-white/8 p-5">
                    <p className="text-sm text-white/70">Chapters seeded</p>
                    <p className="mt-2 text-3xl font-semibold">6</p>
                  </div>
                  <div className="rounded-3xl border border-white/12 bg-white/8 p-5">
                    <p className="text-sm text-white/70">Practice format</p>
                    <p className="mt-2 text-3xl font-semibold">Auto-check</p>
                  </div>
                  <div className="rounded-3xl border border-white/12 bg-white/8 p-5">
                    <p className="text-sm text-white/70">Target tone</p>
                    <p className="mt-2 text-3xl font-semibold">Calm + clear</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <Badge>What students get</Badge>
            <h2 className="display-font text-4xl">A product built for accountancy understanding, not random conversation.</h2>
            <p className="text-base leading-8 text-[var(--muted-ink)]">
              Every workflow in AccyWise is tied to how students actually learn accountancy: chapter by chapter, error by error, and concept by concept.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="overflow-hidden">
                  <CardHeader>
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-[var(--surface-soft)] text-[var(--accent)]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-8 lg:px-10 lg:py-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              ["1. Learn", "Read structured chapter lessons with examples, rules, and common mistakes."],
              ["2. Ask", "Use the AI tutor for chapter-specific doubts and step-by-step re-explanations."],
              ["3. Practice", "Attempt journal-entry drills and quizzes, then track weak areas over time."],
            ].map(([title, description]) => (
              <Card key={title}>
                <CardContent className="space-y-3 p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{title}</p>
                  <p className="text-base leading-7 text-[var(--muted-ink)]">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-6 py-20 lg:grid-cols-2 lg:px-10">
          <Card className="bg-white">
            <CardHeader>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-[var(--surface-soft)] text-[var(--accent)]">
                <Target className="h-6 w-6" />
              </div>
              <CardTitle>Student benefits</CardTitle>
              <CardDescription>
                Reduce fear of accountancy by learning exactly which accounts are affected, why the entry happens, and how mistakes can be corrected.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-[var(--ink)] text-white">
            <CardHeader>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 text-[var(--sun)]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <CardTitle className="text-white">Parent confidence</CardTitle>
              <CardDescription className="text-white/72">
                View strong topics, weak topics, recent learning activity, and an exam-readiness signal without decoding raw accounting jargon.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
          <Card className="overflow-hidden">
            <CardContent className="grid gap-6 p-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <Badge>Pricing placeholder</Badge>
                <h2 className="mt-4 text-3xl font-semibold">Launch pricing will stay simple and student-friendly.</h2>
                <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--muted-ink)]">
                  The MVP includes a placeholder pricing section so you can ship and iterate while validating chapter engagement, AI tutor usage, and practice retention.
                </p>
              </div>
              <Button asChild size="lg">
                <Link href="/signup">Create your account</Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
          <div className="mb-10 text-center">
            <Badge>FAQ</Badge>
            <h2 className="display-font mt-4 text-4xl">Questions students and parents usually ask</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-3xl border border-[var(--line)] bg-white px-6 py-5">
                <summary className="cursor-pointer list-none text-lg font-semibold">{faq.question}</summary>
                <p className="mt-4 text-sm leading-7 text-[var(--muted-ink)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
