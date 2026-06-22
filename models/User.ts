import { Schema, model, models, type Model, type Document } from "mongoose";

export type UserRole = "traveler" | "agent" | "admin";

export interface IUser extends Document {
  fullName: string;
  email: string;
  phone: string;
  password?: string;
  profileImage?: string;
  country: string;
  city: string;
  role: UserRole;
  emailVerified: boolean;
  verificationToken?: string;
  resetToken?: string;
  resetTokenExpiry?: Date;
  // Agent-specific
  agencyName?: string;
  bio?: string;
  approved?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email"],
    },
    phone: { type: String, required: true, trim: true },
    password: { type: String, select: false, minlength: 8 },
    profileImage: { type: String, default: "" },
    country: { type: String, required: true },
    city: { type: String, required: true },
    role: { type: String, enum: ["traveler", "agent", "admin"], default: "traveler", index: true },
    emailVerified: { type: Boolean, default: false },
    verificationToken: { type: String, select: false },
    resetToken: { type: String, select: false },
    resetTokenExpiry: { type: Date, select: false },
    agencyName: { type: String },
    bio: { type: String, maxlength: 500 },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const User: Model<IUser> = models.User || model<IUser>("User", userSchema);
