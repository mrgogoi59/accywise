import { getServerSession } from "next-auth";
import { NextRequest } from "next/server";

import { authOptions } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/http";
import { markChapterCompleted } from "@/services/content-service";

type Context = {
  params: Promise<{
    slug: string;
  }>;
};

export async function POST(_request: NextRequest, context: Context) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return errorResponse("Unauthorized.", 401);
  }

  try {
    const { slug } = await context.params;
    const progress = await markChapterCompleted(session.user.id, slug);
    return successResponse({ success: true, progress });
  } catch (error) {
    return errorResponse(error instanceof Error ? error.message : "Unable to update chapter progress.");
  }
}
