import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const protectedPrefixes = [
  "/dashboard",
  "/chapters",
  "/practice",
  "/quizzes",
  "/progress",
  "/ai-tutor",
  "/parent-summary",
  "/settings",
  "/api/ai",
  "/api/practice",
  "/api/quizzes",
  "/api/chapters",
  "/api/settings",
];

const authPages = ["/login", "/signup", "/forgot-password"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  const isProtected = protectedPrefixes.some((prefix) => pathname.startsWith(prefix));

  if (!token && isProtected) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (token && authPages.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/chapters/:path*",
    "/practice/:path*",
    "/quizzes/:path*",
    "/progress/:path*",
    "/ai-tutor/:path*",
    "/parent-summary/:path*",
    "/settings/:path*",
    "/api/ai/:path*",
    "/api/practice/:path*",
    "/api/quizzes/:path*",
    "/api/chapters/:path*",
    "/api/settings/:path*",
  ],
};
