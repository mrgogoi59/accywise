import { getServerSession } from "next-auth";
import { NextRequest } from "next/server";

import { authOptions } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/http";
import { quizSubmissionSchema } from "@/lib/validation";
import { submitQuizAttempt } from "@/services/quiz-service";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(request: NextRequest, context: Context) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return errorResponse("Unauthorized.", 401);
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = quizSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid quiz submission.");
    }

    const result = await submitQuizAttempt(session.user.id, id, parsed.data.answers);
    return successResponse(result);
  } catch (error) {
    return errorResponse(error instanceof Error ? error.message : "Unable to submit quiz.");
  }
}
