export type SkillCategory =
  | 'Programming'
  | 'Web Development'
  | 'Database'
  | 'Tools'
  | 'AI & ML';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: number | null;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  batch: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  isPlaceholder?: boolean;
  isFeatured?: boolean;
  category?: string;
  problemSolved?: string;
  features?: string[];
  role?: string;
  status?: string;
}

export interface CertificateItem {
  id: string;
  name: string;
  organization: string;
  date: string;
  imageUrl: string;
  credentialUrl: string;
}

export type AchievementCategory =
  | 'Academic Achievements'
  | 'Coding Competitions'
  | 'Workshops'
  | 'Technical Activities';

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  description: string;
  date: string;
  isPlaceholder?: boolean;
}

export interface AboutBlock {
  id: string;
  label: string;
  title: string;
  content: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    title: string;
    subtitle: string;
    intro: string;
    photoUrl: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    location: string;
  };
  about: {
    headline: string;
    summary: string;
    blocks: AboutBlock[];
  };
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  achievements: AchievementItem[];
}
