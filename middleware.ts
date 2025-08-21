import { NextResponse, type NextRequest } from "next/server";

/**
 * AUTH CONFIG (adjust as needed)
 * Assumptions:
 *  - Auth token stored in a cookie named `auth_token` (change AUTH_COOKIE if different)
 *  - Public (unauthenticated) routes: home, login, register
 *  - Auth pages should redirect away when already authenticated
 *  - Protected sections start with any of PROTECTED_PREFIXES
 */
const AUTH_COOKIE = "token"; // <-- change if your cookie name differs

// Routes accessible without authentication
const PUBLIC_PATHS = ["/login"]; // add "/forgot-password" etc.

// Prefixes that require authentication
const PROTECTED_PREFIXES = ["/"]; // extend as you add sections

function isPublicPath(path: string) {
  return PUBLIC_PATHS.includes(path);
}

function isProtectedPath(path: string) {
  if (isPublicPath(path)) return false;
  // Check if the path is exactly one of the protected prefixes or a sub-path of one.
  return PROTECTED_PREFIXES.some((p) => path === p || path.startsWith(p + "/"));
}

export default function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const { pathname } = url;
  const token = req.cookies.get(AUTH_COOKIE)?.value;

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const needsAuth = isProtectedPath(pathname);

  // Unauthenticated user trying to access protected content -> redirect to login
  if (!token && needsAuth) {
    url.pathname = `/login`;
    url.searchParams.set("next", pathname); // preserve intended destination
    return NextResponse.redirect(url);
  }

  // Authenticated user visiting auth pages -> redirect away (dashboard or home)
  if (token && isAuthPage) {
    url.pathname = `/`;
    return NextResponse.redirect(url);
  }

  // Allow public & already-handled paths to continue
  return NextResponse.next();
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. static files)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
