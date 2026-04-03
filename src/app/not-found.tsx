import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--surface)] px-6">
      <Card className="max-w-xl">
        <CardContent className="space-y-4 p-8 text-center">
          <CardTitle>That page could not be found</CardTitle>
          <CardDescription>
            The route may have moved, or the resource is not available for this account yet.
          </CardDescription>
          <Button asChild>
            <Link href="/">Return home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
