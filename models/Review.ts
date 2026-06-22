import { Schema, model, models, type Model, type Document, Types } from "mongoose";

export interface IReview extends Document {
  user: Types.ObjectId;
  rating: number;
  comment: string;
  destination?: Types.ObjectId;
  package?: Types.ObjectId;
  photos: string[];
  approved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const reviewSchema = new Schema<IReview>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, maxlength: 1000 },
    destination: { type: Schema.Types.ObjectId, ref: "Destination", index: true },
    package: { type: Schema.Types.ObjectId, ref: "Package", index: true },
    photos: { type: [String], default: [] },
    approved: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

// A user can review a given package/destination only once.
reviewSchema.index({ user: 1, package: 1 }, { unique: true, sparse: true });
reviewSchema.index({ user: 1, destination: 1 }, { unique: true, sparse: true });

export const Review: Model<IReview> =
  models.Review || model<IReview>("Review", reviewSchema);
