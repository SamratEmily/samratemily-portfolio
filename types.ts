export type ThemeMode = 'dark' | 'light' | 'reading';

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  category: 'live' | 'professional' | 'personal';
  technologies: string[];
  description: string;
  highlights?: string[];
  tools?: string[];
  link?: string;
  domain?: string;
  accent?: 'purple' | 'blue' | 'amber' | 'teal' | 'indigo' | 'rose';
  kpis?: { label: string; value: string }[];
  architecture?: string[];
  previewImage?: string;
  gallery?: { src: string; caption: string }[];
  videos?: { title: string; url: string; type: 'youtube' | 'mp4' }[];
}

export interface WordPressPlugin {
  name: string;
  slug: string;
  version: string;
  banner: string;
  description: string;
  badge: string;
  link: string;
  downloadUrl: string;
  stars: number;
  highlight: string;
  features: string[];
}

export interface Achievement {
  rank: string;
  contest: string;
  team: string;
  year: string;
}

export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  duration: string;
  bullets: string[];
  technologies?: string[];
  keyProjects?: {
    name: string;
    detail: string;
    stack: string[];
  }[];
}

export interface Publication {
  title: string;
  venue: string;
  date: string;
  publisher: string;
  authors: string[];
  researchAreas: string[];
  summary: string;
  metrics: { label: string; value: string }[];
  bullets: string[];
  link: string;
}

export interface SkillColumn {
  title: string;
  accent: 'purple' | 'blue' | 'coral';
  items: string[];
}

export interface Education {
  degree: string;
  shortDegree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  cgpaScale: string;
  status: string;
  coursework: string[];
  highlights: string[];
  ceremonyPhoto?: string;
  ceremonyCaption?: string;
  previousEducation: {
    level: string;
    institution: string;
    location: string;
    duration: string;
    eqf: string;
  }[];
}

export interface AcademicReference {
  name: string;
  title: string;
  institution: string;
  email: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}
