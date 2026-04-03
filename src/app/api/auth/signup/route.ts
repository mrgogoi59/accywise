import { NextRequest } from "next/server";

import { errorResponse, successResponse } from "@/lib/http";
import { signupSchema } from "@/lib/validation";
import { registerStudent } from "@/services/auth-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = signupSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid signup payload.");
    }

    const user = await registerStudent({
      ...parsed.data,
      password: body.password,
    });

    return successResponse({ userId: user.id }, 201);
  } catch (error) {
    return errorResponse(error instanceof Error ? error.message : "Unable to create account.");
  }
}
