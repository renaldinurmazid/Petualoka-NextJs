import { NextResponse, type NextRequest } from 'next/server'

// List of routes that require authentication
const protectedRoutes = ['/account', '/checkout', '/cart']

export function middleware(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value
  const { pathname } = request.nextUrl

  // Check if the current path is a protected route
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  )

  if (isProtectedRoute && !token) {
    // Redirect to home if not logged in
    const url = new URL('/', request.url)
    url.searchParams.set('showLogin', 'true')
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/account/:path*',
    '/checkout/:path*',
    '/cart/:path*',
  ],
}
