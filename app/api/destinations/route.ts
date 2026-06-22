import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { Destination } from "@/models/Destination";
import { destinationSchema } from "@/lib/validations";
import { auth } from "@/auth";
import { ok, fail, handleError } from "@/lib/api";
import { slugify } from "@/lib/utils";

// GET /api/destinations?search=&country=&minBudget=&maxBudget=&minRating=&sort=&page=
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const sp = req.nextUrl.searchParams;
    const query: Record<string, unknown> = { status: "active" };

    if (sp.get("search")) query.$text = { $search: sp.get("search")! };
    if (sp.get("country")) query.country = sp.get("country");
    const minB = sp.get("minBudget");
    const maxB = sp.get("maxBudget");
    if (minB || maxB) {
      query.estimatedBudget = {};
      if (minB) (query.estimatedBudget as Record<string, number>).$gte = Number(minB);
      if (maxB) (query.estimatedBudget as Record<string, number>).$lte = Number(maxB);
    }
    if (sp.get("minRating")) query.rating = { $gte: Number(sp.get("minRating")) };

    const page = Math.max(1, Number(sp.get("page") ?? 1));
    const limit = Math.min(50, Number(sp.get("limit") ?? 12));
    const sortMap: Record<string, Record<string, 1 | -1>> = {
      rating: { rating: -1 },
      budgetAsc: { estimatedBudget: 1 },
      budgetDesc: { estimatedBudget: -1 },
      newest: { createdAt: -1 },
    };
    const sort = sortMap[sp.get("sort") ?? "rating"] ?? { rating: -1 };

    const [items, total] = await Promise.all([
      Destination.find(query).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
      Destination.countDocuments(query),
    ]);

    return ok({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    return handleError(err);
  }
}

// POST /api/destinations  (agent | admin)
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) return fail("Unauthorized", 401);
    if (!["agent", "admin"].includes(session.user.role)) return fail("Forbidden", 403);

    const data = destinationSchema.parse(await req.json());
    await connectDB();

    const created = await Destination.create({
      ...data,
      slug: slugify(`${data.name}-${data.city}`),
      createdBy: session.user.id,
    });
    return ok(created, 201);
  } catch (err) {
    return handleError(err);
  }
}
