import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { Destination } from "@/models/Destination";
import { Package } from "@/models/Package";
import { auth } from "@/auth";
import { ok, fail, handleError } from "@/lib/api";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await connectDB();
    const destination = await Destination.findById(id).lean();
    if (!destination) return fail("Destination not found", 404);
    const packages = await Package.find({ destination: id, status: "active" }).lean();
    return ok({ destination, packages });
  } catch (err) {
    return handleError(err);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (!session?.user || !["agent", "admin"].includes(session.user.role))
      return fail("Forbidden", 403);
    const { id } = await params;
    await connectDB();
    const updated = await Destination.findByIdAndUpdate(id, await req.json(), { new: true });
    if (!updated) return fail("Destination not found", 404);
    return ok(updated);
  } catch (err) {
    return handleError(err);
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    if (session?.user?.role !== "admin") return fail("Forbidden", 403);
    const { id } = await params;
    await connectDB();
    await Destination.findByIdAndDelete(id);
    return ok({ deleted: true });
  } catch (err) {
    return handleError(err);
  }
}
