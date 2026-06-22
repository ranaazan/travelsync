import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { Review } from "@/models/Review";
import { Destination } from "@/models/Destination";
import { Package } from "@/models/Package";
import { reviewSchema } from "@/lib/validations";
import { auth } from "@/auth";
import { ok, fail, handleError } from "@/lib/api";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const sp = req.nextUrl.searchParams;
    const filter: Record<string, unknown> = { approved: true };
    if (sp.get("destination")) filter.destination = sp.get("destination");
    if (sp.get("package")) filter.package = sp.get("package");
    const reviews = await Review.find(filter)
      .populate("user", "fullName profileImage")
      .sort({ createdAt: -1 })
      .lean();
    return ok(reviews);
  } catch (err) {
    return handleError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) return fail("Unauthorized", 401);

    const data = reviewSchema.parse(await req.json());
    if (!data.destination && !data.package)
      return fail("A review must target a destination or package", 422);

    await connectDB();
    const review = await Review.create({ ...data, user: session.user.id });

    // Recalculate the aggregate rating on the target document.
    const targetId = data.package ?? data.destination;
    const matchKey = data.package ? "package" : "destination";
    const stats = await Review.aggregate([
      { $match: { [matchKey]: review[matchKey as "package" | "destination"] } },
      { $group: { _id: null, avg: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);
    if (stats[0]) {
      const ratingUpdate = {
        rating: Math.round(stats[0].avg * 10) / 10,
        reviewCount: stats[0].count,
      };

      if (data.package) {
        await Package.findByIdAndUpdate(targetId, ratingUpdate);
      } else {
        await Destination.findByIdAndUpdate(targetId, ratingUpdate);
      }
    }
    return ok(review, 201);
  } catch (err) {
    return handleError(err);
  }
}
