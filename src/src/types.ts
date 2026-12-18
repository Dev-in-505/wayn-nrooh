export type RouteId =
  | 'home'
  | 'cv'
  | 'portfolio'
  | 'practice'
  | 'plans'
  | 'courses'
  | 'achievements'
  | 'news'
  | 'contact'
  | 'admin'
  | '404';

export interface EvidenceItem {
  id: string;
  title: string;
  sectionKey: string;
  date: string;
  kind: 'image' | 'pdf' | 'document';
  url: string;
  notes: string;
  isPublic: boolean;
}

export interface PortfolioSectionItem {
  key: string;
  title: string;
  summary: string;
}

export interface PracticeCard {
  id: string;
  title: string;
  summary: string;
  details: string;
}

export interface PlanItem {
  id: string;
  title: string;
  type:
    | 'الخطة الفصلية'
    | 'الخطة الأسبوعية'
    | 'الخطط العلاجية'
    | 'الخطط الإثرائية'
    | 'نماذج التحضير'
    | 'أوراق العمل'
    | 'الاختبارات والتقييمات'
    | 'الأنشطة الصفية'
    | 'الأنشطة اللاصفية'
    | 'التقارير التعليمية';
  year: string;
  term: string;
  subject: string;
  fileUrl: string;
}

export interface CourseItem {
  id: string;
  title: string;
  provider: string;
  date: string;
  hours: number;
  category: string;
  certificateUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  organizer: string;
  category: string;
  proofUrl: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  imageUrl: string;
}

export interface TeacherProfile {
  fullName: string;
  roleTitle: string;
  specialty: string;
  qualification: string;
  organization: string;
  school: string;
  educationDept: string;
  yearsOfService: string;
  bio: string;
  avatarUrl: string;
  cvFileUrl: string;
  email: string;
  socialLinks: { label: string; url: string }[];
  experiences: string[];
  softSkills: string[];
  techSkills: string[];
  certifications: string[];
  committees: string[];
  responsibilities: string[];
}

export interface SiteSettings {
  darkMode: boolean;
  sectionsVisible: Record<Exclude<RouteId, 'home' | 'admin' | '404'>, boolean>;
  stats: {
    experienceYears: string;
    coursesCount: string;
    achievementsCount: string;
    initiativesCount: string;
  };
}

export interface SiteData {
  profile: TeacherProfile;
  settings: SiteSettings;
  portfolioSections: PortfolioSectionItem[];
  evidence: EvidenceItem[];
  practices: PracticeCard[];
  plans: PlanItem[];
  courses: CourseItem[];
  achievements: AchievementItem[];
  news: NewsItem[];
}

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  body: string;
  isRead: boolean;
  createdAt: string;
}
