import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your AccyWise account"
      description="Start with chapter learning, interactive journal practice, and a personalised accountancy progress dashboard."
      footer={
        <p>
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-[var(--accent)]">
            Log in instead
          </Link>
        </p>
      }
    >
      <SignupForm />
    </AuthShell>
  );
}
