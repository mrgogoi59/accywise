import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  return (
    <div className={cn("h-2 w-full rounded-full bg-[var(--surface-soft)]", className)}>
      <div
        className="h-2 rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-soft))]"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
