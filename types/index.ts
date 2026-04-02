import type { LucideIcon } from 'lucide-react';

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  services: Service[];
  theme: 'teal' | 'primary' | 'gold';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  content: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
}

export interface NavigationLink {
  label: string;
  href: string;
}

export type SectionTheme = 'dark' | 'light' | 'warm';
