import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value

  // Helper to check if token is expired
  const isTokenExpired = (token: string) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      if (payload.exp && Date.now() >= payload.exp * 1000) {
        return true
      }
      return false
    } catch {
      return true // Invalid token format
    }
  }

  const hasValidToken = token && !isTokenExpired(token)

  // Protect root, comercial and financeiro routes
  const isProtectedRoute = 
    request.nextUrl.pathname === '/' || 
    request.nextUrl.pathname.startsWith('/comercial') ||
    request.nextUrl.pathname.startsWith('/financeiro')

  if (isProtectedRoute && !hasValidToken) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    // Clear the invalid token cookie
    response.cookies.delete('token')
    return response
  }

  // If trying to access login/register while already logged in with a valid token, redirect to hub
  if ((request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/register') && hasValidToken) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

// Configure which paths the middleware should run on
export const config = {
  matcher: ['/', '/comercial', '/comercial/:path*', '/financeiro', '/financeiro/:path*', '/login', '/register'],
}
