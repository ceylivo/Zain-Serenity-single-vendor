import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Keep middleware Edge-compatible. MongoDB-backed rate limiting runs in Node.js route handlers.
export function middleware(_request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api/admin/") && ["POST", "PUT", "PATCH", "DELETE"].includes(request.method) && process.env.DEMO_READ_ONLY === "true") {
    return NextResponse.json({ error: "This demonstration workspace is read-only. Disable DEMO_READ_ONLY to allow administrative changes." }, { status: 403 });
  }
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("Cross-Origin-Resource-Policy", "same-site");
  if (process.env.NODE_ENV === "production") response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
