import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // Public routes that don't need authentication
  const publicRoutes = ["/login", "/register", "/forget-password"];
  
  // If user is trying to access login/register while already logged in
  if (publicRoutes.includes(pathname) && token) {
    return NextResponse.redirect(new URL("/mine", request.url));
  }

  // Protected routes
  const protectedRoutes = [
    "/mine",
    "/profile",
    "/deposit",
    "/upgrade",
    "/rewards",
    "/referral",
    "/add-wallet",
    "/change-password",
    "/help",
    "/add-wallet",
    "/asset",
    "/terms",
    "/withdraw",
    


  ];

  const isProtected = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  // Agar token nahi aur protected route
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}