import { NextRequest } from "next/server";

import { errorResponse, successResponse } from "@/lib/http";
import { resetPasswordSchema } from "@/lib/validation";
import { resetPassword } from "@/services/auth-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = resetPasswordSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid reset payload.");
    }

    await resetPassword(parsed.data.token, parsed.data.password);

    return successResponse({
      success: true,
      message: "Password updated successfully.",
    });
  } catch (error) {
    return errorResponse(error instanceof Error ? error.message : "Unable to reset password.");
  }
}
