import { Schema, model, models, type Model, type Document, Types } from "mongoose";

export interface IDestination extends Document {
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
  status: "active" | "inactive";
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const destinationSchema = new Schema<IDestination>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    country: { type: String, required: true, index: true },
    city: { type: String, required: true },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    attractions: { type: [String], default: [] },
    estimatedBudget: { type: Number, required: true, min: 0 },
    bestSeason: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    status: { type: String, enum: ["active", "inactive"], default: "active", index: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

destinationSchema.index({ name: "text", description: "text", city: "text", country: "text" });
destinationSchema.index({ estimatedBudget: 1, rating: -1 });

export const Destination: Model<IDestination> =
  models.Destination || model<IDestination>("Destination", destinationSchema);
