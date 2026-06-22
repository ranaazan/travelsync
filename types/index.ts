export type UserRole = "traveler" | "agent" | "admin";
export type PackageType = "economy" | "standard" | "premium" | "luxury";
export type HotelTier = "3-star" | "4-star" | "5-star";

export interface Destination {
  _id: string;
  name: string;
  slug: string;
  country: string;
  city: string;
  description: string;
  images: string[];
  attractions: string[];
  estimatedBudget: number;
  bestSeason: string;
  rating: number;
  reviewCount: number;
}

export interface TravelPackage {
  _id: string;
  name: string;
  destination: Destination | string;
  type: PackageType;
  durationNights: number;
  hotel: string;
  meals: string;
  transport: string;
  activities: string[];
  price: number;
  discountPercent: number;
  images: string[];
  rating: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  details?: unknown;
}
