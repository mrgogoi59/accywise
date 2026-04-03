import Link from "next/link";

import { Logo } from "@/components/layout/logo";

export function MarketingFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-10">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-md text-sm leading-6 text-[var(--muted-ink)]">
            AccyWise helps commerce students understand the logic behind accountancy, not just the final answer.
          </p>
        </div>
        <div className="space-y-3 text-sm text-[var(--muted-ink)]">
          <p className="font-semibold text-[var(--ink)]">Product</p>
          <Link href="/chapters" className="block transition hover:text-[var(--ink)]">
            Chapter learning
          </Link>
          <Link href="/practice/journal-entries" className="block transition hover:text-[var(--ink)]">
            Journal practice
          </Link>
          <Link href="/ai-tutor" className="block transition hover:text-[var(--ink)]">
            AI tutor
          </Link>
        </div>
        <div className="space-y-3 text-sm text-[var(--muted-ink)]">
          <p className="font-semibold text-[var(--ink)]">Support</p>
          <Link href="/login" className="block transition hover:text-[var(--ink)]">
            Student login
          </Link>
          <Link href="/signup" className="block transition hover:text-[var(--ink)]">
            Create account
          </Link>
          <p>Built for Class 11 and 12 Accountancy learners in India.</p>
        </div>
      </div>
    </footer>
  );
}
