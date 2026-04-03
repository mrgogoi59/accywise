import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-3 font-semibold text-[var(--ink)]", className)}>
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),#89d6c9)] text-lg font-bold text-white shadow-lg shadow-teal-900/20">
        A
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-base">AccyWise</span>
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--muted-ink)]">
          Accountancy Tutor
        </span>
      </span>
    </Link>
  );
}
