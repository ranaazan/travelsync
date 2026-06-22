import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { registerSchema } from "@/lib/validations";
import { ok, fail, handleError } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = registerSchema.parse(body);

    await connectDB();

    const existing = await User.findOne({ email: data.email });
    if (existing) return fail("Email already registered", 409);

    const hashed = await bcrypt.hash(data.password, 12);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const user = await User.create({
      ...data,
      password: hashed,
      verificationToken,
      // Agents require admin approval before they can publish.
      approved: data.role === "agent" ? false : true,
    });

    // TODO(email): send verification email containing `verificationToken`.
    return ok(
      { id: user._id, email: user.email, role: user.role },
      201
    );
  } catch (err) {
    return handleError(err);
  }
}
