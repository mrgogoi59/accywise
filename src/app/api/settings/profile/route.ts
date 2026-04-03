import { getServerSession } from "next-auth";
import { NextRequest } from "next/server";

import { authOptions } from "@/lib/auth";
import { errorResponse, successResponse } from "@/lib/http";
import { settingsSchema } from "@/lib/validation";
import { updateUserProfile } from "@/services/auth-service";

export async function PATCH(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return errorResponse("Unauthorized.", 401);
  }

  try {
    const body = await request.json();
    const parsed = settingsSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid profile update.");
    }

    const user = await updateUserProfile(session.user.id, parsed.data);
    return successResponse({ success: true, user });
  } catch (error) {
    return errorResponse(error instanceof Error ? error.message : "Unable to update profile.");
  }
}
