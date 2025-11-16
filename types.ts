export type PropertyType = 'sale' | 'rent';
export type PropertyCategory = 'residential' | 'commercial';

export interface Property {
  id: number;
  title: { en: string; ar: string; fr: string };
  description: { en: string; ar: string; fr: string };
  price: number;
  location: { en: string; ar: string; fr: string };
  city: { en: string; ar: string; fr: string };
  type: PropertyType;
  category: PropertyCategory;
  bedrooms: number;
  bathrooms: number;
  area: number; // in square meters
  image: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: { en: string; ar: string; fr: string };
  bio: { en: string; ar: string; fr: string };
  image: string;
}

export interface BlogPost {
  id: number;
  title: { en: string; ar: string; fr: string };
  excerpt: { en: string; ar: string; fr: string };
  date: string;
  author: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  comment: { en: string; ar: string; fr: string };
  location: { en: string; ar: string; fr: string };
}