import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { Booking } from "@/models/Booking";
import { Notification } from "@/models/Notification";
import { auth } from "@/auth";
import { ok, fail, handleError } from "@/lib/api";

const AGENT_TRANSITIONS = ["confirmed", "processing", "approved", "rejected", "completed"];

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    await connectDB();
    const booking = await Booking.findById(id)
      .populate("package", "name images type")
      .populate("user", "fullName email")
      .lean();
    if (!booking) return fail("Booking not found", 404);
    return ok(booking);
  } catch (err) {
    return handleError(err);
  }
}

// PATCH /api/bookings/[id]  body: { status }
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user) return fail("Unauthorized", 401);
    const { id } = await params;
    const { status } = await req.json();
    await connectDB();

    const booking = await Booking.findById(id);
    if (!booking) return fail("Booking not found", 404);

    const role = session.user.role;
    const uid = session.user.id;

    if (role === "traveler") {
      // Travelers may only cancel their own pending/confirmed bookings.
      if (booking.user.toString() !== uid) return fail("Forbidden", 403);
      if (status !== "cancelled") return fail("Travelers can only cancel", 403);
      if (["completed", "cancelled", "rejected"].includes(booking.status))
        return fail(`Cannot cancel a ${booking.status} booking`, 409);
    } else if (role === "agent") {
      if (booking.agent.toString() !== uid) return fail("Forbidden", 403);
      if (!AGENT_TRANSITIONS.includes(status)) return fail("Invalid status", 422);
    } else if (role !== "admin") {
      return fail("Forbidden", 403);
    }

    booking.status = status;
    if (status === "cancelled") booking.paymentStatus = "refunded";
    await booking.save();

    // Notify the traveler of any status change driven by an agent/admin.
    if (role !== "traveler") {
      await Notification.create({
        user: booking.user,
        title: "Booking update",
        message: `Your booking ${booking.reference} is now ${status}.`,
        type: "booking",
        link: `/dashboard/traveler/bookings`,
      });
    }
    return ok(booking);
  } catch (err) {
    return handleError(err);
  }
}
