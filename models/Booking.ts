import { Schema, model, models, type Model, type Document, Types } from "mongoose";

export type BookingStatus =
  | "pending" | "confirmed" | "processing" | "approved" | "rejected" | "completed" | "cancelled";

export interface IBooking extends Document {
  reference: string;
  user: Types.ObjectId;
  package: Types.ObjectId;
  agent: Types.ObjectId;
  travelers: number;
  startDate: Date;
  endDate: Date;
  hotelTier: "3-star" | "4-star" | "5-star";
  activities: string[];
  costBreakdown: {
    packageCost: number;
    hotelCost: number;
    transportCost: number;
    activitiesCost: number;
    discount: number;
    tax: number;
    total: number;
  };
  status: BookingStatus;
  paymentStatus: "unpaid" | "paid" | "refunded";
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    reference: { type: String, required: true, unique: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    package: { type: Schema.Types.ObjectId, ref: "Package", required: true },
    agent: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    travelers: { type: Number, required: true, min: 1 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    hotelTier: { type: String, enum: ["3-star", "4-star", "5-star"], required: true },
    activities: { type: [String], default: [] },
    costBreakdown: {
      packageCost: Number,
      hotelCost: Number,
      transportCost: Number,
      activitiesCost: Number,
      discount: Number,
      tax: Number,
      total: { type: Number, required: true },
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "approved", "rejected", "completed", "cancelled"],
      default: "pending",
      index: true,
    },
    paymentStatus: { type: String, enum: ["unpaid", "paid", "refunded"], default: "unpaid" },
  },
  { timestamps: true }
);

bookingSchema.index({ user: 1, status: 1 });
bookingSchema.index({ createdAt: -1 });

export const Booking: Model<IBooking> =
  models.Booking || model<IBooking>("Booking", bookingSchema);
