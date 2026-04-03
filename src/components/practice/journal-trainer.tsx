"use client";

import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requestJson } from "@/lib/fetcher";
import { formatCurrency } from "@/lib/utils";

type PracticeItem = {
  id: string;
  title: string;
  scenario: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  chapter?: { title: string | null } | null;
};

type RecentAttempt = {
  id: string;
  score: number;
  correct: boolean;
  feedback: string;
  createdAt: string;
  item: {
    title: string;
    chapter?: { title: string | null } | null;
  };
};

type EvaluationResponse = {
  correct: boolean;
  score: number;
  feedback: string;
  likelyConfusion: string;
  correctEntry: {
    debitAccount: string;
    creditAccount: string;
    amount: number;
    formatted: string;
  };
};

export function JournalTrainer({
  items,
  recentAttempts,
}: {
  items: PracticeItem[];
  recentAttempts: RecentAttempt[];
}) {
  const [difficulty, setDifficulty] = useState<PracticeItem["difficulty"] | "ALL">("ALL");
  const [selectedItemId, setSelectedItemId] = useState(items[0]?.id ?? "");
  const [debitAccount, setDebitAccount] = useState("");
  const [creditAccount, setCreditAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<EvaluationResponse | null>(null);
  const [attempts, setAttempts] = useState(recentAttempts);
  const [isPending, startTransition] = useTransition();

  const filteredItems = useMemo(
    () => items.filter((item) => (difficulty === "ALL" ? true : item.difficulty === difficulty)),
    [difficulty, items]
  );

  const selectedItem = filteredItems.find((item) => item.id === selectedItemId) ?? filteredItems[0];

  const onSubmit = async () => {
    if (!selectedItem) {
      return;
    }

    startTransition(async () => {
      try {
        const response = await requestJson<EvaluationResponse>("/api/practice/journal/evaluate", {
          body: {
            itemId: selectedItem.id,
            debitAccount,
            creditAccount,
            amount,
          },
        });

        setResult(response);
        setAttempts((current) => [
          {
            id: crypto.randomUUID(),
            score: response.score,
            correct: response.correct,
            feedback: response.feedback,
            createdAt: new Date().toISOString(),
            item: {
              title: selectedItem.title,
              chapter: selectedItem.chapter,
            },
          },
          ...current,
        ]);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to evaluate entry.");
      }
    });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Badge>Interactive trainer</Badge>
              <CardTitle className="mt-3">Journal-entry practice</CardTitle>
              <CardDescription>
                Enter the debit account, credit account, and amount. The app checks correctness and explains the logic.
              </CardDescription>
            </div>
            <div className="min-w-[180px]">
              <p className="mb-2 text-sm font-semibold text-[var(--ink)]">Difficulty</p>
              <Select value={difficulty} onChange={(event) => setDifficulty(event.target.value as typeof difficulty)}>
                <option value="ALL">All levels</option>
                <option value="EASY">Easy</option>
                <option value="MEDIUM">Medium</option>
                <option value="HARD">Hard</option>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {selectedItem ? (
            <>
              <div className="rounded-[28px] bg-[var(--surface-soft)] p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge>{selectedItem.chapter?.title ?? "General practice"}</Badge>
                  <Badge>{selectedItem.difficulty}</Badge>
                </div>
                <h3 className="mt-4 text-xl font-semibold">{selectedItem.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">{selectedItem.scenario}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <Label htmlFor="practice-item">Practice set</Label>
                  <Select
                    id="practice-item"
                    value={selectedItem.id}
                    onChange={(event) => setSelectedItemId(event.target.value)}
                  >
                    {filteredItems.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label htmlFor="debit-account">Debit account</Label>
                  <Input
                    id="debit-account"
                    value={debitAccount}
                    onChange={(event) => setDebitAccount(event.target.value)}
                    placeholder="e.g. Purchases A/c"
                  />
                </div>
                <div>
                  <Label htmlFor="credit-account">Credit account</Label>
                  <Input
                    id="credit-account"
                    value={creditAccount}
                    onChange={(event) => setCreditAccount(event.target.value)}
                    placeholder="e.g. Cash A/c"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-4 md:flex-row md:items-end">
                <div className="max-w-xs flex-1">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="Enter amount"
                  />
                </div>
                <Button onClick={onSubmit} disabled={isPending}>
                  {isPending ? "Checking entry..." : "Check my entry"}
                </Button>
              </div>
              {result ? (
                <Card className={result.correct ? "border-emerald-200" : "border-amber-200"}>
                  <CardContent className="space-y-4 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                          {result.correct ? "Correct entry" : "Needs correction"}
                        </p>
                        <p className="mt-2 text-2xl font-semibold">{result.score}% score</p>
                      </div>
                      <Badge>{result.correct ? "Well done" : "Review this logic"}</Badge>
                    </div>
                    <p className="text-sm leading-7 text-[var(--muted-ink)]">{result.feedback}</p>
                    {!result.correct && result.likelyConfusion ? (
                      <p className="rounded-2xl bg-[var(--surface-soft)] p-4 text-sm text-[var(--muted-ink)]">
                        Likely confusion: {result.likelyConfusion}
                      </p>
                    ) : null}
                    <div className="rounded-2xl border border-[var(--line)] p-4">
                      <p className="text-sm font-semibold text-[var(--ink)]">Correct format</p>
                      <p className="mt-2 text-sm text-[var(--muted-ink)]">{result.correctEntry.formatted}</p>
                      <p className="mt-2 text-sm text-[var(--muted-ink)]">
                        Amount: {formatCurrency(result.correctEntry.amount)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : null}
            </>
          ) : null}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Badge>Recent attempts</Badge>
          <CardTitle className="mt-3">Practice history</CardTitle>
          <CardDescription>Review recent journal checks and spot recurring mistakes.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {attempts.map((attempt) => (
            <div key={attempt.id} className="rounded-2xl border border-[var(--line)] p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-[var(--ink)]">{attempt.item.title}</p>
                  <p className="text-sm text-[var(--muted-ink)]">{attempt.item.chapter?.title ?? "General practice"}</p>
                </div>
                <Badge>{attempt.correct ? "Correct" : `${attempt.score}%`}</Badge>
              </div>
              <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">{attempt.feedback}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
