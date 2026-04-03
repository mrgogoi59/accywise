import type { ReactNode } from "react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Card, CardContent } from "@/components/ui/card";

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-[var(--surface)] lg:grid-cols-[1.1fr_0.9fr]">
      <div className="hero-panel hidden px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo className="text-white [&_span:last-child_span:last-child]:text-white/70" />
        <div className="space-y-6">
          <p className="w-fit rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
            Built for Indian commerce students
          </p>
          <h1 className="display-font max-w-xl text-5xl leading-tight">
            Learn the logic behind every journal entry, not just the answer key.
          </h1>
          <p className="max-w-xl text-base leading-8 text-white/78">
            AccyWise turns accountancy into clear business-event reasoning with chapter lessons, AI doubt support, and step-by-step practice.
          </p>
        </div>
        <div className="grid gap-4 text-sm text-white/72 md:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold text-white">6+</p>
            <p>Seeded syllabus chapters</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-white">24/7</p>
            <p>AI doubt support</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-white">Step-wise</p>
            <p>Journal practice feedback</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-10 lg:px-12">
        <Card className="w-full max-w-xl">
          <CardContent className="p-8 sm:p-10">
            <div className="mb-8 space-y-4">
              <div className="lg:hidden">
                <Logo />
              </div>
              <div>
                <h2 className="text-3xl font-semibold text-[var(--ink)]">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted-ink)]">{description}</p>
              </div>
            </div>
            {children}
            <div className="mt-8 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted-ink)]">
              {footer}
              <p className="mt-4">
                Need help?{" "}
                <Link href="/" className="font-semibold text-[var(--accent)]">
                  Explore the product
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
