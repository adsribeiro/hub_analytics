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

  // If trying to access dashboard and no valid token is present, redirect to login
  if (request.nextUrl.pathname.startsWith('/dashboard') && !hasValidToken) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    // Clear the invalid token cookie
    response.cookies.delete('token')
    return response
  }

  // If trying to access login/register while already logged in with a valid token, redirect to dashboard
  if ((request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/register') && hasValidToken) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

// Configure which paths the middleware should run on
export const config = {
  matcher: ['/dashboard/:path*', '/login', '/register'],
}
