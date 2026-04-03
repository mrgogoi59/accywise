"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requestJson } from "@/lib/fetcher";
import { cn } from "@/lib/utils";

type QuizQuestion = {
  id: string;
  prompt: string;
  type: "MCQ" | "SHORT_ANSWER";
  options: { label: string; value: string }[] | null;
  explanation: string;
};

type QuizData = {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: QuizQuestion[];
};

type Breakdown = {
  questionId: string;
  prompt: string;
  isCorrect: boolean;
  explanation: string;
  correctOption?: string | null;
  selectedOption?: string;
  textAnswer?: string;
};

export function QuizPlayer({
  quiz,
  compact = false,
}: {
  quiz: QuizData;
  compact?: boolean;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ score: number; percentage: number; breakdown: Breakdown[] } | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = () => {
    startTransition(async () => {
      try {
        const response = await requestJson<{ score: number; percentage: number; breakdown: Breakdown[] }>(
          `/api/quizzes/${quiz.id}/submit`,
          {
            body: {
              answers: quiz.questions.map((question) => ({
                questionId: question.id,
                selectedOption: question.type === "MCQ" ? answers[question.id] : undefined,
                textAnswer: question.type === "SHORT_ANSWER" ? answers[question.id] : undefined,
              })),
            },
          }
        );

        setResult(response);
        toast.success(`Quiz submitted. You scored ${response.percentage}%.`);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to submit quiz.");
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Badge>{compact ? "Quick quiz" : "Chapter assessment"}</Badge>
              <CardTitle className="mt-3">{quiz.title}</CardTitle>
              <CardDescription>{quiz.description}</CardDescription>
            </div>
            <Badge>{quiz.durationMinutes} min</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          {quiz.questions.map((question, index) => (
            <div key={question.id} className="rounded-[28px] border border-[var(--line)] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Question {index + 1}
              </p>
              <p className="mt-3 text-base font-medium leading-7 text-[var(--ink)]">{question.prompt}</p>
              {question.type === "MCQ" ? (
                <div className="mt-4 grid gap-3">
                  {question.options?.map((option) => (
                    <button
                      key={option.value}
                      className={cn(
                        "rounded-2xl border px-4 py-3 text-left text-sm transition",
                        answers[question.id] === option.value
                          ? "border-[var(--accent)] bg-[var(--surface-soft)]"
                          : "border-[var(--line)] hover:bg-[var(--surface-soft)]"
                      )}
                      onClick={() =>
                        setAnswers((current) => ({
                          ...current,
                          [question.id]: option.value,
                        }))
                      }
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              ) : (
                <Input
                  className="mt-4"
                  placeholder="Type your answer in one or two lines"
                  value={answers[question.id] ?? ""}
                  onChange={(event) =>
                    setAnswers((current) => ({
                      ...current,
                      [question.id]: event.target.value,
                    }))
                  }
                />
              )}
            </div>
          ))}
          <Button onClick={onSubmit} disabled={isPending}>
            {isPending ? "Submitting..." : "Submit quiz"}
          </Button>
        </CardContent>
      </Card>
      {result ? (
        <Card>
          <CardHeader>
            <Badge>Result</Badge>
            <CardTitle className="mt-3">You scored {result.percentage}%</CardTitle>
            <CardDescription>
              Review each explanation to strengthen the concept behind the answer.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.breakdown.map((item) => (
              <div key={item.questionId} className="rounded-2xl border border-[var(--line)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold text-[var(--ink)]">{item.prompt}</p>
                  <Badge>{item.isCorrect ? "Correct" : "Review"}</Badge>
                </div>
                <p className="mt-3 text-sm leading-7 text-[var(--muted-ink)]">{item.explanation}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
