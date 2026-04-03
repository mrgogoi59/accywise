"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut, Menu } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { studentNavItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function StudentShell({
  children,
  user,
}: {
  children: ReactNode;
  user: {
    name?: string | null;
    email?: string | null;
    classLevel?: string;
  };
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <div className="mx-auto flex max-w-[1600px] gap-6 px-4 py-4 lg:px-6">
        <aside className="hidden w-72 shrink-0 lg:block">
          <Card className="sticky top-4 overflow-hidden p-5">
            <Logo href="/dashboard" />
            <div className="mt-8 space-y-2">
              {studentNavItems.map((item) => {
                const Icon = item.icon;
                const active = pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                      active
                        ? "bg-[var(--ink)] text-white shadow-lg shadow-slate-900/10"
                        : "text-[var(--muted-ink)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-8 rounded-3xl bg-[var(--surface-soft)] p-4">
              <p className="text-sm font-semibold text-[var(--ink)]">{user.name}</p>
              <p className="text-sm text-[var(--muted-ink)]">{user.classLevel}</p>
              <Button
                variant="ghost"
                className="mt-4 w-full justify-start"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Button>
            </div>
          </Card>
        </aside>
        <div className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between rounded-3xl border border-[var(--line)] bg-white/80 px-4 py-3 shadow-[0_18px_40px_rgba(17,35,51,0.06)] lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent)] text-white">
                <Menu className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--ink)]">AccyWise</p>
                <p className="text-xs text-[var(--muted-ink)]">{user.classLevel}</p>
              </div>
            </div>
            <Button variant="ghost" onClick={() => signOut({ callbackUrl: "/" })}>
              Sign out
            </Button>
          </div>
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
