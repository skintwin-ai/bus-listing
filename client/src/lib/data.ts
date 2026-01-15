/*
 * DESIGN: Dark Atlas Interface
 * Mock data for business directory template demonstration
 * In production, this would be replaced with API calls
 */

import type { Business, Country, City } from "./types";
import { CATEGORIES as CATEGORY_LIST } from "./types";

export const CATEGORIES = CATEGORY_LIST;

export const COUNTRIES: Country[] = [
  { code: "ZA", name: "South Africa", businessCount: 1247, coordinates: { lat: -30.5595, lng: 22.9375 } },
  { code: "US", name: "United States", businessCount: 8432, coordinates: { lat: 37.0902, lng: -95.7129 } },
  { code: "GB", name: "United Kingdom", businessCount: 3218, coordinates: { lat: 55.3781, lng: -3.4360 } },
  { code: "AU", name: "Australia", businessCount: 2156, coordinates: { lat: -25.2744, lng: 133.7751 } },
  { code: "CA", name: "Canada", businessCount: 1893, coordinates: { lat: 56.1304, lng: -106.3468 } },
  { code: "DE", name: "Germany", businessCount: 2847, coordinates: { lat: 51.1657, lng: 10.4515 } },
  { code: "FR", name: "France", businessCount: 2534, coordinates: { lat: 46.2276, lng: 2.2137 } },
  { code: "IT", name: "Italy", businessCount: 1876, coordinates: { lat: 41.8719, lng: 12.5674 } },
  { code: "ES", name: "Spain", businessCount: 1654, coordinates: { lat: 40.4637, lng: -3.7492 } },
  { code: "NL", name: "Netherlands", businessCount: 987, coordinates: { lat: 52.1326, lng: 5.2913 } },
  { code: "BR", name: "Brazil", businessCount: 3421, coordinates: { lat: -14.2350, lng: -51.9253 } },
  { code: "MX", name: "Mexico", businessCount: 1543, coordinates: { lat: 23.6345, lng: -102.5528 } },
  { code: "JP", name: "Japan", businessCount: 4532, coordinates: { lat: 36.2048, lng: 138.2529 } },
  { code: "KR", name: "South Korea", businessCount: 2876, coordinates: { lat: 35.9078, lng: 127.7669 } },
  { code: "IN", name: "India", businessCount: 5234, coordinates: { lat: 20.5937, lng: 78.9629 } },
  { code: "AE", name: "United Arab Emirates", businessCount: 1234, coordinates: { lat: 23.4241, lng: 53.8478 } },
  { code: "SG", name: "Singapore", businessCount: 876, coordinates: { lat: 1.3521, lng: 103.8198 } },
  { code: "TH", name: "Thailand", businessCount: 1987, coordinates: { lat: 15.8700, lng: 100.9925 } },
  { code: "PH", name: "Philippines", businessCount: 1432, coordinates: { lat: 12.8797, lng: 121.7740 } },
  { code: "NG", name: "Nigeria", businessCount: 876, coordinates: { lat: 9.0820, lng: 8.6753 } },
];

export const CITIES: Record<string, City[]> = {
  ZA: [
    { name: "Johannesburg", slug: "johannesburg", countryCode: "ZA", businessCount: 423, coordinates: { lat: -26.2041, lng: 28.0473 } },
    { name: "Cape Town", slug: "cape-town", countryCode: "ZA", businessCount: 387, coordinates: { lat: -33.9249, lng: 18.4241 } },
    { name: "Durban", slug: "durban", countryCode: "ZA", businessCount: 234, coordinates: { lat: -29.8587, lng: 31.0218 } },
    { name: "Pretoria", slug: "pretoria", countryCode: "ZA", businessCount: 156, coordinates: { lat: -25.7479, lng: 28.2293 } },
    { name: "Port Elizabeth", slug: "port-elizabeth", countryCode: "ZA", businessCount: 89, coordinates: { lat: -33.9608, lng: 25.6022 } },
    { name: "Bloemfontein", slug: "bloemfontein", countryCode: "ZA", businessCount: 67, coordinates: { lat: -29.0852, lng: 26.1596 } },
    { name: "Sandton", slug: "sandton", countryCode: "ZA", businessCount: 145, coordinates: { lat: -26.1076, lng: 28.0567 } },
    { name: "Randburg", slug: "randburg", countryCode: "ZA", businessCount: 98, coordinates: { lat: -26.0936, lng: 28.0064 } },
  ],
  US: [
    { name: "New York", slug: "new-york", countryCode: "US", businessCount: 1234, coordinates: { lat: 40.7128, lng: -74.0060 } },
    { name: "Los Angeles", slug: "los-angeles", countryCode: "US", businessCount: 987, coordinates: { lat: 34.0522, lng: -118.2437 } },
    { name: "Chicago", slug: "chicago", countryCode: "US", businessCount: 654, coordinates: { lat: 41.8781, lng: -87.6298 } },
    { name: "Houston", slug: "houston", countryCode: "US", businessCount: 543, coordinates: { lat: 29.7604, lng: -95.3698 } },
    { name: "Miami", slug: "miami", countryCode: "US", businessCount: 432, coordinates: { lat: 25.7617, lng: -80.1918 } },
    { name: "San Francisco", slug: "san-francisco", countryCode: "US", businessCount: 387, coordinates: { lat: 37.7749, lng: -122.4194 } },
  ],
  GB: [
    { name: "London", slug: "london", countryCode: "GB", businessCount: 1543, coordinates: { lat: 51.5074, lng: -0.1278 } },
    { name: "Manchester", slug: "manchester", countryCode: "GB", businessCount: 432, coordinates: { lat: 53.4808, lng: -2.2426 } },
    { name: "Birmingham", slug: "birmingham", countryCode: "GB", businessCount: 387, coordinates: { lat: 52.4862, lng: -1.8904 } },
    { name: "Edinburgh", slug: "edinburgh", countryCode: "GB", businessCount: 234, coordinates: { lat: 55.9533, lng: -3.1883 } },
  ],
};

export const BUSINESSES: Business[] = [
  {
    id: "749656951770301",
    name: "RegimA Zone Wellness Centre",
    slug: "regima-zone-wellness-centre",
    countryCode: "ZA",
    countryName: "South Africa",
    city: "Johannesburg",
    category: "Spa & Wellness",
    address: {
      street: "123 Wellness Drive",
      suite: "Suite 4A",
      city: "Johannesburg",
      state: "Gauteng",
      zip: "2196",
    },
    coordinates: { lat: -26.1076, lng: 28.0567 },
    website: "https://regima-zone.co.za",
    phone: "+27 11 234 5678",
    email: "info@regima-zone.co.za",
    description: "RegimA Zone Wellness Centre offers premium skincare treatments, advanced facials, and holistic wellness services. Our expert therapists use cutting-edge technology combined with natural ingredients to deliver transformative results.",
    images: ["/images/business-placeholder-1.png"],
    rating: 4.8,
    reviewCount: 127,
    posts: [
      {
        id: "1",
        date: "2026-01-10",
        content: "Excited to announce our new HydraFacial treatment! Book now and receive 20% off your first session. Limited time offer.",
        image: "/images/business-placeholder-2.png",
      },
      {
        id: "2",
        date: "2026-01-05",
        content: "Thank you to all our amazing clients for making 2025 our best year yet! Here's to more glowing skin in 2026.",
      },
    ],
  },
  {
    id: "849656951770302",
    name: "Luxe Hair Studio",
    slug: "luxe-hair-studio",
    countryCode: "ZA",
    countryName: "South Africa",
    city: "Johannesburg",
    category: "Hair Salon",
    address: {
      street: "45 Fashion Avenue",
      city: "Sandton",
      state: "Gauteng",
      zip: "2196",
    },
    coordinates: { lat: -26.1096, lng: 28.0547 },
    website: "https://luxehairstudio.co.za",
    phone: "+27 11 345 6789",
    description: "Luxe Hair Studio is Sandton's premier destination for cutting-edge hair styling, coloring, and treatments. Our award-winning stylists create personalized looks that enhance your natural beauty.",
    images: ["/images/business-placeholder-3.png"],
    rating: 4.9,
    reviewCount: 234,
    posts: [],
  },
  {
    id: "949656951770303",
    name: "Nail Art Paradise",
    slug: "nail-art-paradise",
    countryCode: "ZA",
    countryName: "South Africa",
    city: "Johannesburg",
    category: "Nail Salon",
    address: {
      street: "78 Beauty Lane",
      city: "Rosebank",
      state: "Gauteng",
      zip: "2196",
    },
    coordinates: { lat: -26.1456, lng: 28.0437 },
    phone: "+27 11 456 7890",
    description: "Nail Art Paradise specializes in creative nail designs, gel extensions, and luxurious manicure and pedicure services. Our talented nail technicians bring your nail art dreams to life.",
    images: ["/images/business-placeholder-2.png"],
    rating: 4.7,
    reviewCount: 89,
    posts: [],
  },
  {
    id: "149656951770304",
    name: "The Gentleman's Barber",
    slug: "the-gentlemans-barber",
    countryCode: "ZA",
    countryName: "South Africa",
    city: "Cape Town",
    category: "Barbershop",
    address: {
      street: "12 Long Street",
      city: "Cape Town",
      state: "Western Cape",
      zip: "8001",
    },
    coordinates: { lat: -33.9249, lng: 18.4241 },
    website: "https://gentlemansbarber.co.za",
    phone: "+27 21 123 4567",
    description: "The Gentleman's Barber offers classic and contemporary grooming services for the modern man. From precision haircuts to hot towel shaves, we deliver an exceptional barbershop experience.",
    images: ["/images/business-placeholder-3.png"],
    rating: 4.6,
    reviewCount: 156,
    posts: [],
  },
  {
    id: "249656951770305",
    name: "Serenity Spa & Beauty",
    slug: "serenity-spa-beauty",
    countryCode: "ZA",
    countryName: "South Africa",
    city: "Cape Town",
    category: "Spa & Wellness",
    address: {
      street: "34 Ocean View Road",
      city: "Camps Bay",
      state: "Western Cape",
      zip: "8005",
    },
    coordinates: { lat: -33.9506, lng: 18.3777 },
    website: "https://serenityspa.co.za",
    phone: "+27 21 234 5678",
    description: "Serenity Spa & Beauty is a tranquil oasis offering world-class spa treatments with breathtaking ocean views. Indulge in our signature massages, facials, and body treatments.",
    images: ["/images/business-placeholder-1.png"],
    rating: 4.9,
    reviewCount: 312,
    posts: [],
  },
];

// Helper functions
export function getCountryByCode(code: string): Country | undefined {
  return COUNTRIES.find((c) => c.code.toLowerCase() === code.toLowerCase());
}

export function getCitiesByCountry(countryCode: string): City[] {
  return CITIES[countryCode.toUpperCase()] || [];
}

export function getBusinessesByCity(countryCode: string, citySlug: string): Business[] {
  return BUSINESSES.filter(
    (b) =>
      b.countryCode.toLowerCase() === countryCode.toLowerCase() &&
      b.city.toLowerCase().replace(/\s+/g, "-") === citySlug.toLowerCase()
  );
}

export function getBusinessById(id: string): Business | undefined {
  return BUSINESSES.find((b) => b.id === id);
}

export function searchBusinesses(query: string): Business[] {
  const lowerQuery = query.toLowerCase();
  return BUSINESSES.filter(
    (b) =>
      b.name.toLowerCase().includes(lowerQuery) ||
      b.category.toLowerCase().includes(lowerQuery) ||
      b.city.toLowerCase().includes(lowerQuery) ||
      b.description.toLowerCase().includes(lowerQuery)
  );
}

export function getBusinessesByCountry(countryCode: string): Business[] {
  return BUSINESSES.filter(
    (b) => b.countryCode.toLowerCase() === countryCode.toLowerCase()
  );
}

// Get all unique first letters of cities for A-Z filter
export function getCityFirstLetters(countryCode: string): string[] {
  const cities = getCitiesByCountry(countryCode);
  const letters = new Set(cities.map((c) => c.name[0].toUpperCase()));
  return Array.from(letters).sort();
}

// Filter cities by first letter
export function filterCitiesByLetter(countryCode: string, letter: string): City[] {
  return getCitiesByCountry(countryCode).filter(
    (c) => c.name[0].toUpperCase() === letter.toUpperCase()
  );
}
