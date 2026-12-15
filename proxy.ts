import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const ADMIN_LOGIN = "/admin/login";
const MEMBERS_LOGIN = "/membros/login";

const MEMBER_PUBLIC = new Set([
  MEMBERS_LOGIN,
  "/membros/cadastro",
  "/membros/verificar-email",
]);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = getSessionCookie(request);
  const hasUser = Boolean(sessionCookie);

  if (pathname.startsWith("/membros")) {
    const isPublic = MEMBER_PUBLIC.has(pathname);
    if (!hasUser && !isPublic) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = MEMBERS_LOGIN;
      loginUrl.search = "";
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin")) {
    if (!hasUser && pathname !== ADMIN_LOGIN) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = ADMIN_LOGIN;
      loginUrl.search = "";
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/membros/:path*"],
};
