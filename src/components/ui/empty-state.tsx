import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

export function EmptyState({
  title,
  description,
  ctaLabel,
  href,
}: {
  title: string;
  description: string;
  ctaLabel?: string;
  href?: string;
}) {
  return (
    <Card>
      <CardContent className="space-y-4 py-10 text-center">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        {ctaLabel && href ? (
          <Button asChild variant="secondary">
            <Link href={href} className="mx-auto">
              {ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
