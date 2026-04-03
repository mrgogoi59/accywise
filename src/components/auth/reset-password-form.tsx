"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requestJson } from "@/lib/fetcher";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    startTransition(async () => {
      try {
        await requestJson<{ message: string }>("/api/auth/reset-password", {
          body: { token, password },
        });
        toast.success("Password updated successfully.");
        router.push("/login");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to reset password.");
      }
    });
  };

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div>
        <Label htmlFor="reset-password">New password</Label>
        <Input
          id="reset-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? "Updating password..." : "Set new password"}
      </Button>
    </form>
  );
}
