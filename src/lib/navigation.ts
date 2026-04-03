import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  BrainCircuit,
  Gauge,
  GraduationCap,
  LayoutDashboard,
  PenSquare,
  ScrollText,
  Settings,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const studentNavItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/chapters", label: "Chapters", icon: BookOpen },
  { href: "/practice/journal-entries", label: "Practice", icon: PenSquare },
  { href: "/quizzes", label: "Quizzes", icon: ScrollText },
  { href: "/progress", label: "Progress", icon: Gauge },
  { href: "/ai-tutor", label: "AI Tutor", icon: BrainCircuit },
  { href: "/parent-summary", label: "Parent Summary", icon: GraduationCap },
  { href: "/settings", label: "Settings", icon: Settings },
];
