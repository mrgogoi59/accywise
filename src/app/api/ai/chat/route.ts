import { getServerSession } from "next-auth";
import { NextRequest } from "next/server";

import { authOptions } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/http";
import { aiChatSchema } from "@/lib/validation";
import { sendTutorMessage } from "@/services/ai-service";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return errorResponse("Unauthorized.", 401);
  }

  try {
    const body = await request.json();
    const parsed = aiChatSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid AI request.");
    }

    const response = await sendTutorMessage({
      userId: session.user.id,
      ...parsed.data,
    });

    return successResponse(response);
  } catch (error) {
    return errorResponse(error instanceof Error ? error.message : "Unable to generate tutor response.");
  }
}
