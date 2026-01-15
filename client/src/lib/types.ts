/*
 * DESIGN: Dark Atlas Interface
 * Type definitions for business directory data structures
 */

export interface Business {
  id: string;
  name: string;
  slug: string;
  countryCode: string;
  countryName: string;
  city: string;
  category: string;
  address: {
    street: string;
    suite?: string;
    city: string;
    state?: string;
    zip: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  website?: string;
  phone?: string;
  email?: string;
  description: string;
  images: string[];
  posts: Post[];
  rating?: number;
  reviewCount?: number;
}

export interface Post {
  id: string;
  date: string;
  content: string;
  image?: string;
}

export interface Country {
  code: string;
  name: string;
  businessCount: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface City {
  name: string;
  slug: string;
  countryCode: string;
  businessCount: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface SearchFilters {
  query?: string;
  category?: string;
  country?: string;
  city?: string;
}

// Category types for filtering
export const CATEGORIES = [
  "Beauty Salon",
  "Hair Salon",
  "Nail Salon",
  "Spa & Wellness",
  "Barbershop",
  "Skincare Clinic",
  "Massage Therapy",
  "Makeup Artist",
] as const;

export type Category = typeof CATEGORIES[number];
