import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function proxy(request) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  let payload = null;

  // 1. token verify on first time
  if (token) {
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      // token is wrong or expire redirect to login page and delete cookie
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("token");
      return response;
    }
  }

  // 2. login without profile page
  if (pathname.startsWith('/profile')) {
    if (!payload) return NextResponse.redirect(new URL("/login", request.url));
  }

  // 3. login with auth route
  if (pathname === '/login' || pathname === '/register') {
    if (payload) return NextResponse.redirect(new URL("/profile", request.url));
  }

  // 4. Admin panel security
  const isAdminPath = pathname.startsWith('/products/new') || pathname.match(/^\/products\/[^\/]+\/edit$/);
  const isServerAction = request.method === 'POST' && request.headers.has('Next-Action') && pathname.startsWith('/products');

  if (isAdminPath || isServerAction) {
    if (!payload) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (payload.userType !== 'Admin') {
      return NextResponse.redirect(new URL("/products", request.url));
    }
  }

  // 5. load page if all is well
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
