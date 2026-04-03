import { getServerSession } from "next-auth";
import { NextRequest } from "next/server";

import { authOptions } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/http";
import { journalEvaluationSchema } from "@/lib/validation";
import { submitPracticeAttempt } from "@/services/practice-service";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return errorResponse("Unauthorized.", 401);
  }

  try {
    const body = await request.json();
    const parsed = journalEvaluationSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid practice submission.");
    }

    const result = await submitPracticeAttempt(session.user.id, parsed.data);
    return successResponse(result);
  } catch (error) {
    return errorResponse(error instanceof Error ? error.message : "Unable to score journal entry.");
  }
}
