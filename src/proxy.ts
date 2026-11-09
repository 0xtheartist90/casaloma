import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The /visit/for/<value> and /events/for/<value> pages exist only as rewrite targets for "?for=<value>" (next.config.ts).
// Requested directly they answer 404. A rewritten request never comes through here: the proxy runs on the address as typed,
// before the rewrite.
export function proxy(request: NextRequest) {
  return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
}

export const config = { matcher: ["/visit/for/:path*", "/events/for/:path*"] };
