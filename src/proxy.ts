import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_LOGIN, SESSION_COOKIE } from "@/constants/admin";

export function proxy(request: NextRequest) {
  if (
    request.nextUrl.pathname !== ADMIN_LOGIN &&
    !request.cookies.get(SESSION_COOKIE)?.value
  )
    return NextResponse.redirect(new URL(ADMIN_LOGIN, request.url));
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*"] };
