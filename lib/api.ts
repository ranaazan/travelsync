import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function ok<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function fail(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ success: false, message, details }, { status });
}

export function handleError(err: unknown) {
  if (err instanceof ZodError) {
    return fail("Validation failed", 422, err.flatten().fieldErrors);
  }
  if (err instanceof Error && err.message.includes("E11000")) {
    return fail("A record with these details already exists", 409);
  }
  console.error("[API ERROR]", err);
  return fail("Internal server error", 500);
}
