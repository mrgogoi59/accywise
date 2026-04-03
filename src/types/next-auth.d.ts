import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: string;
      classLevel: string;
      preferredLanguage: string;
    };
  }

  interface User {
    role?: string;
    classLevel?: string;
    preferredLanguage?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: string;
    classLevel?: string;
    preferredLanguage?: string;
  }
}
