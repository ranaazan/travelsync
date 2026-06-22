import { Schema, model, models, type Model, type Document, Types } from "mongoose";

export interface IWishlist extends Document {
  user: Types.ObjectId;
  destinations: Types.ObjectId[];
  packages: Types.ObjectId[];
}

const wishlistSchema = new Schema<IWishlist>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    destinations: [{ type: Schema.Types.ObjectId, ref: "Destination" }],
    packages: [{ type: Schema.Types.ObjectId, ref: "Package" }],
  },
  { timestamps: true }
);

export const Wishlist: Model<IWishlist> =
  models.Wishlist || model<IWishlist>("Wishlist", wishlistSchema);
