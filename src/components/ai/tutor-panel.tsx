"use client";

import { useMemo, useState, useTransition } from "react";
import { BookOpenText, SendHorizontal } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { requestJson } from "@/lib/fetcher";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  role: "USER" | "ASSISTANT";
  content: string;
};

type ChatSession = {
  id: string;
  title: string;
  chapter?: { title: string | null } | null;
  messages: ChatMessage[];
};

type ChapterOption = {
  slug: string;
  title: string;
};

export function TutorPanel({
  initialSessions,
  chapterOptions,
  initialChapterSlug,
  compact = false,
}: {
  initialSessions: ChatSession[];
  chapterOptions: ChapterOption[];
  initialChapterSlug?: string;
  compact?: boolean;
}) {
  const [sessions, setSessions] = useState(initialSessions);
  const [currentSessionId, setCurrentSessionId] = useState<string | undefined>(initialSessions[0]?.id);
  const [chapterSlug, setChapterSlug] = useState(initialChapterSlug ?? chapterOptions[0]?.slug ?? "");
  const [message, setMessage] = useState("");
  const [intent, setIntent] = useState<"doubt" | "simplify" | "example" | "steps" | "mistake">("doubt");
  const [isPending, startTransition] = useTransition();

  const currentSession = useMemo(
    () => sessions.find((session) => session.id === currentSessionId),
    [currentSessionId, sessions]
  );

  const messages = currentSession?.messages ?? [];

  const sendMessage = async (customMessage?: string, customIntent?: typeof intent) => {
    const outgoingMessage = customMessage ?? message;

    if (!outgoingMessage.trim()) {
      return;
    }

    const optimisticMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "USER",
      content: outgoingMessage,
    };

    const optimisticSession: ChatSession = currentSession
      ? {
          ...currentSession,
          messages: [...currentSession.messages, optimisticMessage],
        }
      : {
          id: "temp",
          title: outgoingMessage.slice(0, 60),
          chapter: chapterOptions.find((option) => option.slug === chapterSlug)
            ? { title: chapterOptions.find((option) => option.slug === chapterSlug)?.title ?? null }
            : null,
          messages: [optimisticMessage],
        };

    setSessions((current) => {
      if (currentSession) {
        return current.map((session) => (session.id === currentSession.id ? optimisticSession : session));
      }

      return [optimisticSession, ...current];
    });

    setMessage("");

    try {
      const response = await requestJson<{
        sessionId: string;
        message: string;
        suggestions: string[];
      }>("/api/ai/chat", {
        body: {
          sessionId: currentSessionId,
          chapterSlug,
          intent: customIntent ?? intent,
          message: outgoingMessage,
        },
      });

      setSessions((current) => {
        const existing = current.find((session) => session.id === response.sessionId);

        if (!existing) {
          return [
            {
              id: response.sessionId,
              title: outgoingMessage.slice(0, 60),
              chapter: chapterOptions.find((option) => option.slug === chapterSlug)
                ? { title: chapterOptions.find((option) => option.slug === chapterSlug)?.title ?? null }
                : null,
              messages: [
                optimisticMessage,
                {
                  id: crypto.randomUUID(),
                  role: "ASSISTANT",
                  content: response.message,
                },
              ],
            },
            ...current.filter((session) => session.id !== "temp"),
          ];
        }

        return current.map((session) =>
          session.id === response.sessionId
            ? {
                ...session,
                messages: [
                  ...session.messages.filter((item) => item.id !== optimisticMessage.id),
                  optimisticMessage,
                  {
                    id: crypto.randomUUID(),
                    role: "ASSISTANT",
                    content: response.message,
                  },
                ],
              }
            : session
        );
      });

      setCurrentSessionId(response.sessionId);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to contact tutor.");
    }
  };

  return (
    <div className={cn("grid gap-6", compact ? "lg:grid-cols-1" : "lg:grid-cols-[300px_1fr]")}>
      {!compact ? (
        <Card>
          <CardHeader>
            <Badge>Saved sessions</Badge>
            <CardTitle>AI tutor history</CardTitle>
            <CardDescription>Each conversation stays attached to your account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {sessions.length ? (
              sessions.map((session) => (
                <button
                  key={session.id}
                  className={cn(
                    "w-full rounded-2xl border px-4 py-3 text-left transition",
                    currentSessionId === session.id
                      ? "border-[var(--accent)] bg-[var(--surface-soft)]"
                      : "border-[var(--line)] hover:bg-[var(--surface-soft)]"
                  )}
                  onClick={() => setCurrentSessionId(session.id)}
                >
                  <p className="font-semibold text-[var(--ink)]">{session.title}</p>
                  <p className="mt-1 text-xs text-[var(--muted-ink)]">
                    {session.chapter?.title ?? "General tutor session"}
                  </p>
                </button>
              ))
            ) : (
              <p className="text-sm text-[var(--muted-ink)]">Your first tutor chat will appear here.</p>
            )}
          </CardContent>
        </Card>
      ) : null}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Badge>Specialised AI tutor</Badge>
              <CardTitle className="mt-3">Ask within the chapter context</CardTitle>
              <CardDescription>
                The tutor stays focused on accountancy logic, journal reasoning, and board-style explanations.
              </CardDescription>
            </div>
            <BookOpenText className="h-10 w-10 text-[var(--accent)]" />
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--ink)]">Chapter context</p>
              <Select value={chapterSlug} onChange={(event) => setChapterSlug(event.target.value)}>
                {chapterOptions.map((chapter) => (
                  <option key={chapter.slug} value={chapter.slug}>
                    {chapter.title}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--ink)]">Response mode</p>
              <Select value={intent} onChange={(event) => setIntent(event.target.value as typeof intent)}>
                <option value="doubt">Answer my doubt</option>
                <option value="simplify">Explain more simply</option>
                <option value="example">Give another example</option>
                <option value="steps">Show step by step</option>
                <option value="mistake">What mistake am I making?</option>
              </Select>
            </div>
          </div>

          <div className="space-y-3 rounded-[28px] bg-[var(--surface-soft)] p-5">
            <div className="flex flex-wrap gap-2">
              {[
                "Explain this in easier language",
                "Give me one more example",
                "Why is one account debited and the other credited?",
                "Show the journal entry step by step",
              ].map((prompt) => (
                <button
                  key={prompt}
                  className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm text-[var(--muted-ink)] transition hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  onClick={() => sendMessage(prompt, intent)}
                >
                  {prompt}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {messages.length ? (
                messages.map((chatMessage) => (
                  <div
                    key={chatMessage.id}
                    className={cn(
                      "max-w-3xl rounded-[28px] px-5 py-4 text-sm leading-7",
                      chatMessage.role === "USER"
                        ? "ml-auto bg-[var(--ink)] text-white"
                        : "border border-[var(--line)] bg-white text-[var(--muted-ink)]"
                    )}
                  >
                    {chatMessage.content}
                  </div>
                ))
              ) : (
                <div className="rounded-[28px] border border-dashed border-[var(--line)] bg-white px-5 py-8 text-sm text-[var(--muted-ink)]">
                  Start with a chapter doubt like “Why is capital credited when the owner introduces cash?”
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Textarea
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask an accountancy doubt in simple language..."
            />
            <div className="flex justify-end">
              <Button
                onClick={() => startTransition(() => void sendMessage())}
                disabled={isPending}
              >
                {isPending ? "Thinking..." : "Send to tutor"}
                <SendHorizontal className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
