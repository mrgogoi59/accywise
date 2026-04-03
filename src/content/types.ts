export type DifficultySeed = "EASY" | "MEDIUM" | "HARD";
export type QuizQuestionTypeSeed = "MCQ" | "SHORT_ANSWER";

export type LessonSectionSeed = {
  title: string;
  content: string;
  bulletPoints: string[];
  example?: {
    title: string;
    narrative: string;
    note?: string;
  };
};

export type QuizQuestionSeed = {
  type: QuizQuestionTypeSeed;
  prompt: string;
  options?: { label: string; value: string }[];
  correctOption?: string;
  acceptedAnswers?: string[];
  explanation: string;
  hint?: string;
  difficulty: DifficultySeed;
  tags: string[];
};

export type PracticeItemSeed = {
  title: string;
  scenario: string;
  difficulty: DifficultySeed;
  debitAccount: string;
  creditAccount: string;
  amount: number;
  explanation: string;
  accountBreakdown: {
    debit: {
      name: string;
      type: string;
      reason: string;
    };
    credit: {
      name: string;
      type: string;
      reason: string;
    };
  };
  likelyConfusions: string[];
};

export type ChapterSeed = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  boardFocus: string;
  classLevel: "Class 11" | "Class 12";
  order: number;
  estimatedMinutes: number;
  featured?: boolean;
  keyOutcomes: string[];
  keyRules: string[];
  commonMistakes: string[];
  sections: LessonSectionSeed[];
  quiz: {
    title: string;
    description: string;
    durationMinutes: number;
    passPercentage: number;
    questions: QuizQuestionSeed[];
  };
  practiceItems: PracticeItemSeed[];
};
