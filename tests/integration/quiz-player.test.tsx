import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { QuizPlayer } from "@/components/quizzes/quiz-player";

const fetchMock = vi.fn();

describe("QuizPlayer", () => {
  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
  });

  it("submits the quiz payload and renders the result explanation", async () => {
    vi.stubGlobal("fetch", fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        score: 1,
        percentage: 100,
        breakdown: [
          {
            questionId: "q1",
            prompt: "The accounting equation is?",
            isCorrect: true,
            explanation: "Assets = Capital + Liabilities",
          },
        ],
      }),
    }));

    const user = userEvent.setup();

    render(
      <QuizPlayer
        quiz={{
          id: "quiz_1",
          title: "Equation Quiz",
          description: "Test the foundation.",
          durationMinutes: 8,
          questions: [
            {
              id: "q1",
              prompt: "The accounting equation is?",
              type: "MCQ",
              options: [
                { label: "Assets = Capital + Liabilities", value: "A" },
                { label: "Assets = Expenses + Income", value: "B" },
              ],
              explanation: "Assets = Capital + Liabilities",
            },
          ],
        }}
      />
    );

    await user.click(screen.getByText("Assets = Capital + Liabilities"));
    await user.click(screen.getByRole("button", { name: "Submit quiz" }));

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(await screen.findByText("You scored 100%")).toBeInTheDocument();
    expect(screen.getAllByText("Assets = Capital + Liabilities")).toHaveLength(2);
  });
});
