import { NextRequest } from "next/server";

import { successResponse } from "@/lib/http";
import { forgotPasswordSchema } from "@/lib/validation";
import { requestPasswordReset } from "@/services/auth-service";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = forgotPasswordSchema.safeParse(body);

  if (parsed.success) {
    await requestPasswordReset(parsed.data.email);
  }

  return successResponse({
    success: true,
    message: "If an account exists, a reset link has been sent.",
  });
}
