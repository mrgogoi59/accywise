import { z } from "zod";

export const loginSchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const signupSchema = loginSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters."),
  classLevel: z.enum(["Class 11", "Class 12"]),
});

export const forgotPasswordSchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const aiChatIntentSchema = z.enum([
  "doubt",
  "simplify",
  "example",
  "steps",
  "mistake",
  "recommendation",
]);

export const aiChatSchema = z.object({
  sessionId: z.string().optional(),
  chapterSlug: z.string().optional(),
  practiceItemId: z.string().optional(),
  intent: aiChatIntentSchema,
  message: z.string().min(2).max(1_200),
});

export const journalEvaluationSchema = z.object({
  itemId: z.string().min(1),
  debitAccount: z.string().min(2),
  creditAccount: z.string().min(2),
  amount: z.coerce.number().positive(),
});

export const quizSubmissionSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        selectedOption: z.string().optional(),
        textAnswer: z.string().optional(),
      })
    )
    .min(1),
});

export const settingsSchema = z.object({
  name: z.string().min(2),
  classLevel: z.enum(["Class 11", "Class 12"]),
  preferredLanguage: z.enum(["ENGLISH", "HINDI", "ASSAMESE"]),
});
