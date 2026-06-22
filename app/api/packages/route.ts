import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { Package } from "@/models/Package";
import { packageSchema } from "@/lib/validations";
import { auth } from "@/auth";
import { ok, fail, handleError } from "@/lib/api";

// GET /api/packages?destination=&type=&maxPrice=&minRating=&page=
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const sp = req.nextUrl.searchParams;
    const query: Record<string, unknown> = { status: "active" };

    if (sp.get("destination")) query.destination = sp.get("destination");
    if (sp.get("type")) query.type = sp.get("type");
    if (sp.get("maxPrice")) query.price = { $lte: Number(sp.get("maxPrice")) };
    if (sp.get("minRating")) query.rating = { $gte: Number(sp.get("minRating")) };

    const page = Math.max(1, Number(sp.get("page") ?? 1));
    const limit = Math.min(50, Number(sp.get("limit") ?? 12));

    const [items, total] = await Promise.all([
      Package.find(query)
        .populate("destination", "name city country images")
        .sort({ rating: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Package.countDocuments(query),
    ]);

    return ok({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    return handleError(err);
  }
}

// POST /api/packages  (agent | admin)
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !["agent", "admin"].includes(session.user.role))
      return fail("Forbidden", 403);

    const data = packageSchema.parse(await req.json());
    await connectDB();
    const created = await Package.create({ ...data, agent: session.user.id });
    return ok(created, 201);
  } catch (err) {
    return handleError(err);
  }
}
