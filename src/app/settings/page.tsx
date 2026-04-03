import { StudentShell } from "@/components/layout/student-shell";
import { ProfileForm } from "@/components/settings/profile-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { getSession, requireUser } from "@/lib/session";

export default async function SettingsPage() {
  const user = await requireUser();
  const session = await getSession();
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
  });

  if (!dbUser) {
    return null;
  }

  return (
    <StudentShell user={session?.user ?? { name: dbUser.name, email: dbUser.email, classLevel: dbUser.classLevel }}>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <Badge>Settings</Badge>
            <CardTitle className="mt-3">Profile and learning preferences</CardTitle>
            <CardDescription>
              Update your name, class level, and preferred language while the product remains English-first in the MVP.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProfileForm
              initialValues={{
                name: dbUser.name,
                classLevel: dbUser.classLevel as "Class 11" | "Class 12",
                preferredLanguage: dbUser.preferredLanguage,
              }}
            />
          </CardContent>
        </Card>
      </div>
    </StudentShell>
  );
}
