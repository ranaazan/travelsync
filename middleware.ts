// middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const ROLE_GUARDS = [
  { prefix: "/dashboard/admin", roles: ["admin"] },
  { prefix: "/dashboard/agent", roles: ["agent", "admin"] },
  { prefix: "/dashboard/traveler", roles: ["traveler", "agent", "admin"] },
];

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET,
  });

  const path = req.nextUrl.pathname;
  const guard = ROLE_GUARDS.find((g) => path.startsWith(g.prefix));

  if (!guard) return NextResponse.next();

  if (!token) {
    const url = new URL("/login", req.nextUrl);
    url.searchParams.set("callbackUrl", path);
    return NextResponse.redirect(url);
  }

  if (!guard.roles.includes(token.role as string)) {
    return NextResponse.redirect(new URL("/dashboard/traveler", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*"],
};