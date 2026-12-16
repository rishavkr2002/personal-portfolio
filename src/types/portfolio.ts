export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ProfileData {
  name: string;
  roleTitle: string;
  animatedRoles: readonly string[];
  location: string;
  email: string;
  phone: string;
  greeting: string;
  heroHeadline: string;
  heroDescription: string;
  aboutParagraphs: readonly string[];
  portraitPath: string;
  portraitAlt: string;
  resumePath: string;
  resumeDownloadFilename: string;
  github: SocialLink;
  linkedin: SocialLink;
}

export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools';

export interface SkillItem {
  name: string;
  iconKey: string;
  context: string;
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  subtitle: string;
  items: readonly SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  highlights: readonly string[];
  technologies: readonly string[];
}

export interface ProjectArchitectureNote {
  label: string;
  status: 'implemented' | 'in-development';
  items: readonly string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  longDescription: string;
  statusLabel: string;
  statusTone: 'complete' | 'active-development';
  technologies: readonly string[];
  features: readonly string[];
  architectureBreakdown?: readonly ProjectArchitectureNote[];
  githubUrl?: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  liveDemoUrl?: string;
  previewKind: 'interview-ace' | 'waitless' | 'generic';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel?: string;
  isPrimary: boolean;
  focusSummary?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  certificateId: string;
  imagePath?: string;
  imageAlt?: string;
  skillsCovered: readonly string[];
}
