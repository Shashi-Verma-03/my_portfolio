export interface Project {
  id: number;
  title: string;
  company: string;
  description: string;
  highlights: string[];
  techStack: string[];
  liveLink?: string;
  githubUrl?: string;
}

export interface ContactInfo {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedInUrl: string;
  githubUrl: string;
  resumeUrl: string;
}

export interface ExperienceEntry {
  id: number;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  points: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}
