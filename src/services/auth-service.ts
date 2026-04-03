import { addMinutes } from "date-fns";
import { randomUUID } from "node:crypto";

import { Language, Prisma } from "@prisma/client";

import { sendPasswordResetEmail } from "@/lib/email";
import { getEnv } from "@/lib/env";
import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { settingsSchema, signupSchema } from "@/lib/validation";

export async function createStarterProgress(userId: string) {
  const chapters = await prisma.chapter.findMany({
    select: { id: true },
    orderBy: { order: "asc" },
  });

  if (!chapters.length) {
    return;
  }

  await prisma.chapterProgress.createMany({
    data: chapters.map((chapter) => ({
      userId,
      chapterId: chapter.id,
    })),
  });
}

export async function registerStudent(input: Prisma.UserCreateInput & { password: string }) {
  const parsed = signupSchema.safeParse({
    name: input.name,
    email: input.email,
    password: input.password,
    classLevel: input.classLevel,
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Invalid signup data.");
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });

  if (existingUser) {
    throw new Error("An account with that email already exists.");
  }

  const passwordHash = await hashPassword(parsed.data.password);

  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      classLevel: parsed.data.classLevel,
      preferredLanguage: Language.ENGLISH,
      role: "STUDENT",
    },
  });

  await Promise.all([
    createStarterProgress(user.id),
    prisma.activityLog.create({
      data: {
        userId: user.id,
        type: "SIGNUP",
        title: "Account created",
        description: "Welcome to AccyWise. Your personalised dashboard is ready.",
      },
    }),
  ]);

  return user;
}

export async function requestPasswordReset(email: string) {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (!user) {
    return;
  }

  const token = randomUUID();

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      token,
      expiresAt: addMinutes(new Date(), 30),
    },
  });

  const env = getEnv();
  const baseUrl = env.NEXTAUTH_URL ?? env.APP_URL;
  const resetLink = `${baseUrl}/reset-password/${token}`;
  await sendPasswordResetEmail(user.email, resetLink);
}

export async function resetPassword(token: string, password: string) {
  const resetToken = await prisma.passwordResetToken.findUnique({
    where: { token },
  });

  if (!resetToken || resetToken.usedAt || resetToken.expiresAt < new Date()) {
    throw new Error("This reset link is invalid or has expired.");
  }

  await prisma.user.update({
    where: { id: resetToken.userId },
    data: {
      passwordHash: await hashPassword(password),
    },
  });

  await prisma.passwordResetToken.update({
    where: { id: resetToken.id },
    data: { usedAt: new Date() },
  });
}

export async function updateUserProfile(
  userId: string,
  input: {
    name: string;
    classLevel: "Class 11" | "Class 12";
    preferredLanguage: "ENGLISH" | "HINDI" | "ASSAMESE";
  }
) {
  const parsed = settingsSchema.safeParse(input);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Invalid settings.");
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      name: parsed.data.name,
      classLevel: parsed.data.classLevel,
      preferredLanguage: parsed.data.preferredLanguage,
    },
  });

  await prisma.activityLog.create({
    data: {
      userId,
      type: "PROFILE_UPDATED",
      title: "Profile updated",
      description: "Learning preferences and account details were updated.",
    },
  });

  return user;
}
