import { NextRequest } from "next/server";
import crypto from "crypto";
import { differenceInCalendarDays } from "date-fns";
import { connectDB } from "@/lib/db";
import { Booking } from "@/models/Booking";
import { Package } from "@/models/Package";
import { Notification } from "@/models/Notification";
import { bookingSchema } from "@/lib/validations";
import { calculateTripCost } from "@/lib/cost-calculator";
import { auth } from "@/auth";
import { ok, fail, handleError } from "@/lib/api";

// GET /api/bookings  → current user's bookings (agents/admins see ones assigned to them)
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) return fail("Unauthorized", 401);
    await connectDB();

    const sp = req.nextUrl.searchParams;
    const filter: Record<string, unknown> = {};
    if (session.user.role === "traveler") filter.user = session.user.id;
    else if (session.user.role === "agent") filter.agent = session.user.id;
    if (sp.get("status")) filter.status = sp.get("status");

    const bookings = await Booking.find(filter)
      .populate("package", "name images type")
      .sort({ createdAt: -1 })
      .lean();
    return ok(bookings);
  } catch (err) {
    return handleError(err);
  }
}

// POST /api/bookings  → traveler creates a booking; price recomputed server-side.
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) return fail("Unauthorized", 401);

    const data = bookingSchema.parse(await req.json());
    await connectDB();

    const pkg = await Package.findById(data.package);
    if (!pkg) return fail("Package not found", 404);

    const nights = Math.max(1, differenceInCalendarDays(data.endDate, data.startDate));

    // NEVER trust a client-sent total. Recompute from the source-of-truth package.
    const breakdown = calculateTripCost({
      packageType: pkg.type,
      travelers: data.travelers,
      nights,
      hotelTier: data.hotelTier,
      basePackagePrice: pkg.price,
      discountPercent: pkg.discountPercent,
    });

    const booking = await Booking.create({
      reference: "TS-" + crypto.randomBytes(4).toString("hex").toUpperCase(),
      user: session.user.id,
      package: pkg._id,
      agent: pkg.agent,
      travelers: data.travelers,
      startDate: data.startDate,
      endDate: data.endDate,
      hotelTier: data.hotelTier,
      activities: data.activities,
      costBreakdown: {
        packageCost: breakdown.packageCost,
        hotelCost: breakdown.hotelCost,
        transportCost: breakdown.transportCost,
        activitiesCost: breakdown.activitiesCost,
        discount: breakdown.discount,
        tax: breakdown.tax,
        total: breakdown.total,
      },
      status: "pending",
    });

    await Notification.create({
      user: pkg.agent,
      title: "New booking received",
      message: `Booking ${booking.reference} is awaiting your confirmation.`,
      type: "booking",
      link: `/dashboard/agent/bookings/${booking._id}`,
    });

    return ok(booking, 201);
  } catch (err) {
    return handleError(err);
  }
}
