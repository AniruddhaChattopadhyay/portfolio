export type ProjectCategory =
  | 'systems'
  | 'research'
  | 'opensource'
  | 'entrepreneurship'
  | 'ml-ai';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectArchitectureStep {
  stage: string;
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  organization?: string;
  role?: string;
  status?: 'active' | 'shipped' | 'acquired' | 'published';
  description: string;
  longDescription: string;
  highlights?: string[];
  metrics?: ProjectMetric[];
  architecture?: ProjectArchitectureStep[];
  diagramKey?: 'delta' | 'konversai' | 'auto-harness' | 'tool-drift';
  technologies: string[];
  category: ProjectCategory;
  imageUrl?: string;
  links?: {
    github?: string;
    demo?: string;
    paper?: string;
    website?: string;
  };
  date: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  product?: string;
  role: string;
  type: 'Full Time' | 'Part Time' | 'Volunteer' | 'Contract' | 'Internship';
  location: string;
  startDate: string;
  endDate: string | 'Present';
  summary?: string;
  impact?: string;
  description: string[];
  technologies?: string[];
  projectLink?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  type: 'journal' | 'conference' | 'preprint';
  year: number;
  month?: string;
  firstAuthor?: boolean;
  abstract: string;
  keyResults?: string[];
  bibtex?: string;
  links?: {
    paper?: string;
    doi?: string;
    arxiv?: string;
    code?: string;
    live?: string;
  };
  award?: string;
}

export interface OngoingResearch {
  id: string;
  title: string;
  collaborators: string;
  period: string;
  summary: string;
  tags: string[];
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  longDescription?: string;
  category: 'international' | 'national' | 'academic' | 'industry';
  link?: string;
  images?: string[];
  technologies?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  readingTime: number;
  author: string;
  coverImage?: string;
  lastUpdated?: string;
  draft?: boolean;
}

export interface ResearchLog extends BlogPost {
  status: 'ongoing' | 'completed' | 'paused';
  topic: string;
}

export type WorkLog = BlogPost;
