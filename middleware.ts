import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes yang tidak memerlukan autentikasi
const publicRoutes = ['/'];
const protectedRoutes = ['/home'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Cek apakah route adalah protected route
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isPublicRoute = publicRoutes.some(route => pathname === route || pathname.startsWith(route));
  
  // Get token dari cookies
  const token = request.cookies.get('auth-token')?.value;
  
  // Jika mencoba mengakses protected route tanpa token, redirect ke login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  // Jika sudah login dan mencoba mengakses halaman login, redirect ke home
  if (isPublicRoute && token && pathname === '/') {
    return NextResponse.redirect(new URL('/home', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};