"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { requestJson } from "@/lib/fetcher";

export function MarkCompleteButton({ slug }: { slug: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      variant="secondary"
      onClick={() =>
        startTransition(async () => {
          try {
            await requestJson(`/api/chapters/${slug}/complete`);
            toast.success("Chapter marked as completed.");
          } catch (error) {
            toast.error(error instanceof Error ? error.message : "Unable to update chapter.");
          }
        })
      }
      disabled={isPending}
    >
      {isPending ? "Updating..." : "Mark as completed"}
    </Button>
  );
}
