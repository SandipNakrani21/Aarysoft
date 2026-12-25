/** Add confirmed vacancies to `openRoles`; an empty array shows the speculative-application state. */

import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Clock,
  Globe2,
  HeartPulse,
  Sprout,
  Users2,
} from "lucide-react";

export type Role = {
  slug: string;
  title: string;
  discipline: "Engineering" | "Design" | "Quality" | "Platform";
  location: string;
  type: "Full-time" | "Contract";
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const openRoles: Role[] = [];

export const benefits: { title: string; icon: LucideIcon; description: string }[] = [
  {
    title: "Flexible working",
    icon: Clock,
    description: "Hybrid and remote arrangements, with hours that fit around real life.",
  },
  {
    title: "Learning budget",
    icon: BookOpen,
    description: "Time and budget for courses, certifications and conferences each year.",
  },
  {
    title: "Real ownership",
    icon: Sprout,
    description: "You own features end to end, including the decisions that shape them.",
  },
  {
    title: "Health cover",
    icon: HeartPulse,
    description: "Medical cover for you and your immediate family.",
  },
  {
    title: "Global projects",
    icon: Globe2,
    description: "Work with clients across industries and regions, not one account forever.",
  },
  {
    title: "Small teams",
    icon: Users2,
    description: "Project teams stay small, so your work is visible and your voice carries.",
  },
];

export const culturePoints: { title: string; description: string }[] = [
  {
    title: "Engineers talk to clients",
    description:
      "The people building the system join the conversations that shape it. Requirements do not arrive through three layers of translation.",
  },
  {
    title: "Reviews are for learning",
    description:
      "Code review exists to improve the code and the engineer, not to gatekeep. Nobody merges alone, including senior engineers.",
  },
  {
    title: "Estimates are honest",
    description:
      "We do not commit teams to dates that require weekend work. When something is late, we say so early.",
  },
  {
    title: "Deep work is protected",
    description:
      "Meetings are clustered so there are long uninterrupted blocks. Most days have one scheduled call at most.",
  },
];
