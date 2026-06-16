// تعريف أنواع البيانات المشتركة في الموقع
export type Contact = {
  phone: string;
  whatsapp: string;
  email: string;
  linkedin: string;
  location: string;
};

export type Experience = {
  title: string;
  company?: string;
  period: string;
  points: string[];
};

export type Education = {
  degree: string;
  institution: string;
  year: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  image?: string;
  video?: string;
  pdf?: string;
  tags: string[];
};

export type AcademicProject = {
  name: string;
  description: string;
  role: string;
  technologies: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Language = {
  name: string;
  level: string;
};

export type Certificate = {
  name: string;
  institution: string;
  year: string;
  image?: string;
};

export type NavLink = {
  href: string;
  label: string;
};
