"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requestJson } from "@/lib/fetcher";

export function SignupForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    password: "",
    classLevel: "Class 11",
  });

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    startTransition(async () => {
      try {
        await requestJson<{ userId: string }>("/api/auth/signup", {
          body: formState,
        });

        await signIn("credentials", {
          redirect: false,
          email: formState.email,
          password: formState.password,
        });

        toast.success("Account created. Welcome to AccyWise.");
        router.push("/dashboard");
        router.refresh();
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to create account.");
      }
    });
  };

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div>
        <Label htmlFor="name">Student name</Label>
        <Input
          id="name"
          value={formState.name}
          onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))}
          required
        />
      </div>
      <div>
        <Label htmlFor="signup-email">Email</Label>
        <Input
          id="signup-email"
          type="email"
          value={formState.email}
          onChange={(event) => setFormState((current) => ({ ...current, email: event.target.value }))}
          required
        />
      </div>
      <div>
        <Label htmlFor="class-level">Class level</Label>
        <Select
          id="class-level"
          value={formState.classLevel}
          onChange={(event) => setFormState((current) => ({ ...current, classLevel: event.target.value }))}
        >
          <option value="Class 11">Class 11</option>
          <option value="Class 12">Class 12</option>
        </Select>
      </div>
      <div>
        <Label htmlFor="signup-password">Password</Label>
        <Input
          id="signup-password"
          type="password"
          value={formState.password}
          onChange={(event) => setFormState((current) => ({ ...current, password: event.target.value }))}
          required
        />
      </div>
      <Button className="w-full" type="submit" disabled={isPending}>
        {isPending ? "Creating account..." : "Create account"}
      </Button>
      <p className="text-sm text-[var(--muted-ink)]">
        By creating an account, you can access chapters, practice history, quiz scores, and AI tutor chat history.
      </p>
      <p className="text-sm text-[var(--muted-ink)]">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[var(--accent)]">
          Log in
        </Link>
      </p>
    </form>
  );
}
