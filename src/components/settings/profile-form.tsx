"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { requestJson } from "@/lib/fetcher";

export function ProfileForm({
  initialValues,
}: {
  initialValues: {
    name: string;
    classLevel: "Class 11" | "Class 12";
    preferredLanguage: "ENGLISH" | "HINDI" | "ASSAMESE";
  };
}) {
  const [formState, setFormState] = useState(initialValues);
  const [isPending, startTransition] = useTransition();

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    startTransition(async () => {
      try {
        await requestJson("/api/settings/profile", {
          method: "PATCH",
          body: formState,
        });
        toast.success("Profile updated.");
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to update profile.");
      }
    });
  };

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div>
        <Label htmlFor="settings-name">Name</Label>
        <Input
          id="settings-name"
          value={formState.name}
          onChange={(event) => setFormState((current) => ({ ...current, name: event.target.value }))}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label htmlFor="settings-class">Class level</Label>
          <Select
            id="settings-class"
            value={formState.classLevel}
            onChange={(event) => setFormState((current) => ({ ...current, classLevel: event.target.value as "Class 11" | "Class 12" }))}
          >
            <option value="Class 11">Class 11</option>
            <option value="Class 12">Class 12</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="settings-language">Preferred language</Label>
          <Select
            id="settings-language"
            value={formState.preferredLanguage}
            onChange={(event) =>
              setFormState((current) => ({
                ...current,
                preferredLanguage: event.target.value as "ENGLISH" | "HINDI" | "ASSAMESE",
              }))
            }
          >
            <option value="ENGLISH">English</option>
            <option value="HINDI">Hindi</option>
            <option value="ASSAMESE">Assamese</option>
          </Select>
        </div>
      </div>
      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}
