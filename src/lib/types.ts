import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export interface Project {
  title: string;
  description: string;
  image?: string;
  images?: string[];
  skills: string[];
  github?: string;
  live?: string;
  /** One line on what the product is, shown above the description in the modal. */
  tagline?: string;
  /** Engineering decisions worth a reviewer's time: the "how", not the feature list. */
  highlights?: string[];
  /** Source exists but is not public; shows "Private repo" instead of "Source only". */
  private?: boolean;
}

export interface TimelineItemData {
  title: string;
  period?: string;
  issuer?: string;
  date?: string;
  description: string;
  details?: string[];
  credentialId?: string;
  /** Student role: listed on the timeline but left out of the industry-experience total. */
  student?: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  skills: string[];
}

export interface SkillItem {
  name: string;
  icon: IconType;
  /** Set on skills being picked up right now. */
  learning?: boolean;
}

export interface FocusArea {
  name: string;
  status: "Learning" | "Refreshing";
  detail: string;
  icon: LucideIcon;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: SkillItem[];
}

export type CardVariant = "big" | "wide" | "small";

export interface Accent {
  key: string;
  /** The exact stack this colour stands for, e.g. "Next.js", shown on cards. */
  label: string;
  text: string;
  hoverText: string;
  border: string;
  tint: string;
  gradient: string;
  dot: string;
}

export interface ProductionApp {
  name: string;
  platform: string;
  tagline: string;
  description: string;
  tags: string[];
  /** Store or live links. Add each one once its public URL is ready. */
  links?: { label: string; url: string }[];
}
