import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

type PageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function ResetPasswordPage({ params }: PageProps) {
  const { token } = await params;

  return (
    <AuthShell
      title="Set a new password"
      description="Choose a fresh password to continue learning with your chapter history, quiz attempts, and saved tutor sessions."
      footer={
        <p>
          Need a new reset link?{" "}
          <Link href="/forgot-password" className="font-semibold text-[var(--accent)]">
            Request it again
          </Link>
        </p>
      }
    >
      <ResetPasswordForm token={token} />
    </AuthShell>
  );
}
