export interface Certification {
  title: string;
  provider: string;
  date: string;
}
export interface Experience{
  Place: string;
  duration: Int16Array;
  project_name: string;
}
export interface Education {
  degree: string;
  school: string;
  period: string;
  description?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  text: string;
}

export interface ProfileData {
  experience: any;
  name: string;
  title: string;
  objective: string;
  location: string;
  phone: string;
  email: string;
  languages: { language: string; level: string }[];
  education: Education[];
  certifications: Certification[];
  skills: SkillCategory[];
  socials: SocialLink[];
  interests: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}