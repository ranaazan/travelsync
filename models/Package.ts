import { Schema, model, models, type Model, type Document, Types } from "mongoose";

export type PackageType = "economy" | "standard" | "premium" | "luxury";

export interface IPackage extends Document {
  name: string;
  destination: Types.ObjectId;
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
  reviewCount: number;
  agent: Types.ObjectId;
  status: "active" | "inactive";
  createdAt: Date;
  updatedAt: Date;
}

const packageSchema = new Schema<IPackage>(
  {
    name: { type: String, required: true, trim: true },
    destination: { type: Schema.Types.ObjectId, ref: "Destination", required: true, index: true },
    type: { type: String, enum: ["economy", "standard", "premium", "luxury"], required: true, index: true },
    durationNights: { type: Number, required: true, min: 1 },
    hotel: { type: String, required: true },
    meals: { type: String, required: true },
    transport: { type: String, required: true },
    activities: { type: [String], default: [] },
    price: { type: Number, required: true, min: 0, index: true },
    discountPercent: { type: Number, default: 0, min: 0, max: 100 },
    images: { type: [String], default: [] },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    agent: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true }
);

packageSchema.virtual("finalPrice").get(function (this: IPackage) {
  return Math.round(this.price * (1 - this.discountPercent / 100));
});
packageSchema.set("toJSON", { virtuals: true });

export const Package: Model<IPackage> =
  models.Package || model<IPackage>("Package", packageSchema);
