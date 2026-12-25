import type { IconType } from "react-icons";

export type ProjectStatus = "production" | "finished" | "in-progress";

export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription?: string;
  /** Paragraphs shown in the detail modal. Falls back to detailedDescription. */
  longDescription?: string[];
  /** Highlighted line under the title in the detail modal. */
  subtitle?: string;
  year?: number;
  status?: ProjectStatus;
  technologies: string[];
  category: string;
  featured?: boolean;
  image?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  websiteUrl?: string;
  /** Text of the website button. Defaults to "Visit website". */
  websiteLabel?: string;
  caseStudyUrl?: string;
  problem?: string;
  solution?: string;
  howItWorks?: string;
  keyFeatures?: string[];
  highlights?: string[];
  challenges?: string[];
  results?: string;
}

export interface Skill {
  name: string;
  category: string;
  icon: IconType;
  brandColor: string;
  description?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon?: string;
}

export interface ContactConfig {
  email: string;
  linkedinUrl: string;
  githubUrl: string;
}

export interface Education {
  title: string;
  organization?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  status?: "in-progress" | "completed";
  description?: string;
  highlights?: string[];
  domains?: string[];
  logo?: string;
  category: "education";
  technologies?: string[];
  link?: string;
}

export interface Experience {
  title: string;
  organization?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  duration?: string;
  description?: string;
  highlights?: string[];
  logo?: string;
  category: "experience";
  technologies?: string[];
  link?: string;
}

export interface NavigationItem {
  label: string;
  href: `#${string}`;
}

export interface AboutHighlight {
  title: string;
  description: string;
  marker: string;
}

export interface CVConfig {
  filePath: string;
  title: string;
  downloadFileName: string;
  lastUpdated?: string;
  previewImage?: string;
}

export interface GitHubConfig {
  username: string;
  profileUrl: string;
  displayName?: string;
}

export interface Repository {
  name: string;
  description: string;
  primaryLanguage?: string;
  technologies?: string[];
  stars?: number;
  forks?: number;
  githubUrl?: string;
}
