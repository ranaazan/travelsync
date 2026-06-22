import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2, "Name is too short").max(80),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Invalid phone number").max(20),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
  country: z.string().min(2),
  city: z.string().min(2),
  role: z.enum(["traveler", "agent"]).default("traveler"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({ email: z.string().email() });

export const resetPasswordSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8),
});

export const destinationSchema = z.object({
  name: z.string().min(2),
  country: z.string().min(2),
  city: z.string().min(2),
  description: z.string().min(20),
  images: z.array(z.string().url()).min(1, "At least one image"),
  attractions: z.array(z.string()).default([]),
  estimatedBudget: z.number().positive(),
  bestSeason: z.string().min(2),
  status: z.enum(["active", "inactive"]).default("active"),
});

export const packageSchema = z.object({
  name: z.string().min(2),
  destination: z.string().min(1, "Destination is required"),
  type: z.enum(["economy", "standard", "premium", "luxury"]),
  durationNights: z.number().int().positive(),
  hotel: z.string().min(2),
  meals: z.string().min(2),
  transport: z.string().min(2),
  activities: z.array(z.string()).default([]),
  price: z.number().positive(),
  discountPercent: z.number().min(0).max(100).default(0),
  images: z.array(z.string().url()).default([]),
});

export const bookingSchema = z.object({
  package: z.string().min(1),
  travelers: z.number().int().positive(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  hotelTier: z.enum(["3-star", "4-star", "5-star"]),
  activities: z.array(z.string()).default([]),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().min(5).max(1000),
  destination: z.string().optional(),
  package: z.string().optional(),
  photos: z.array(z.string().url()).default([]),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type DestinationInput = z.infer<typeof destinationSchema>;
export type PackageInput = z.infer<typeof packageSchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
