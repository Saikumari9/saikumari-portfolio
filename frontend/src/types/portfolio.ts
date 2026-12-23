export interface ProfileStat {
  value: string;
  label: string;
  accent: 'violet' | 'blue' | 'cyan' | 'pink';
}

export interface PortfolioProfile {
  id: number;
  full_name: string;
  hero_greeting: string;
  professional_title: string;
  hero_headline: string;
  hero_subtitle: string;
  availability_status: string;
  location: string;
  email: string;
  phone: string;
  experience_years: string;
  current_company: string;
  current_role: string;
  employment_period: string;
  about_paragraphs: string[];
  focus_areas: string[];
  stats: ProfileStat[];
  linkedin_url: string;
  github_url: string;
  resume_url: string;
  profile_image_url: string;
  updated_at?: string | null;
}

export interface ProjectItem {
  id: number;
  code: string;
  title: string;
  slug: string;
  category: string;
  event_or_context: string;
  achievement_badge: string;
  short_description: string;
  full_description: string;
  technologies: string[];
  contributions: string[];
  github_url: string;
  live_demo_url: string;
  visual_theme: 'audio' | 'video' | 'scraper' | 'hospital' | 'backend' | 'ai' | 'cloud';
  is_featured: boolean;
  display_order: number;
}

export interface SkillItem {
  id: number;
  name: string;
  category: string;
  icon_key: string;
  display_order: number;
}

export interface SkillCategory {
  name: string;
  skills: SkillItem[];
}

export interface ExperienceSubProject {
  title: string;
  technologies: string[];
  responsibilities: string[];
}

export interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  duration: string;
  employment_type: string;
  location: string;
  summary: string;
  sub_projects: ExperienceSubProject[];
  additional_responsibilities: string[];
  technologies: string[];
  is_current: boolean;
  display_order: number;
}

export interface AchievementItem {
  id: number;
  title: string;
  description: string;
  date_label: string;
  badge_label: string;
  icon_key: string;
  display_order: number;
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  score_label: string;
  duration: string;
  highlights: string[];
  display_order: number;
}

export interface PortfolioData {
  profile: PortfolioProfile;
  projects: ProjectItem[];
  skills: SkillItem[];
  skill_categories: SkillCategory[];
  experiences: ExperienceItem[];
  achievements: AchievementItem[];
  education: EducationItem[];
}

export interface ContactMessageItem {
  id: number;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface PaginationInfo {
  page: number;
  per_page: number;
  total: number;
  pages: number;
}

export interface AdminUser {
  id: number;
  username: string;
  email: string;
  role: string;
  is_active: boolean;
  last_login_at: string | null;
}

export interface DashboardOverview {
  counts: {
    projects: number;
    skills: number;
    experiences: number;
    messages: number;
    unread_messages: number;
  };
  recent_messages: ContactMessageItem[];
}
