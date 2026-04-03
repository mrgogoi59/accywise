import { Resend } from "resend";

import { getEnv } from "@/lib/env";

export async function sendPasswordResetEmail(email: string, resetLink: string) {
  const env = getEnv();

  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL) {
    console.info(`Password reset link for ${email}: ${resetLink}`);
    return;
  }

  const resend = new Resend(env.RESEND_API_KEY);

  await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: email,
    subject: "Reset your AccyWise password",
    html: `
      <div style="font-family: Arial, sans-serif; color: #12212f;">
        <h2>Reset your AccyWise password</h2>
        <p>Click the button below to create a new password. This link expires in 30 minutes.</p>
        <p>
          <a href="${resetLink}" style="display: inline-block; padding: 12px 18px; background: #1f7a74; color: #ffffff; text-decoration: none; border-radius: 8px;">
            Reset password
          </a>
        </p>
        <p>If you did not request this, you can ignore this email.</p>
      </div>
    `,
  });
}
