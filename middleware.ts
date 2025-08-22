import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/auth/signin',
    '/auth/signup',
    '/auth/error',
    '/auth/verify-request',
    '/explore',
    '/listings',
    '/api/auth',
    '/api/health'
  ]

  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || pathname.startsWith(route)
  )

  // Allow public routes
  if (isPublicRoute) {
    return NextResponse.next()
  }

  // Require authentication for protected routes
  if (!session) {
    return NextResponse.redirect(new URL('/auth/signin', req.url))
  }

  // Admin routes - require business account
  if (pathname.startsWith('/admin')) {
    if (session.user?.accountType !== 'BUSINESS') {
      return NextResponse.redirect(new URL('/auth/signin', req.url))
    }
  }

  // Business routes - require business account
  if (pathname.startsWith('/my-business')) {
    if (session.user?.accountType !== 'BUSINESS') {
      return NextResponse.redirect(new URL('/explore', req.url))
    }
  }

  // API routes protection
  if (pathname.startsWith('/api/')) {
    const protectedApiRoutes = [
      '/api/listings',
      '/api/bookings',
      '/api/messages',
      '/api/notifications',
      '/api/users',
      '/api/admin'
    ]

    const isProtectedRoute = protectedApiRoutes.some(route => 
      pathname.startsWith(route)
    )

    if (isProtectedRoute && !session) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Admin API routes
    if (pathname.startsWith('/api/admin') && session.user?.accountType !== 'BUSINESS') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      )
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth.js routes)
     * - api/health (health check)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api/auth|api/health|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)',
  ],
}