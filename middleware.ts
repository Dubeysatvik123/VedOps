import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if the request is for API routes that need authentication
  if (request.nextUrl.pathname.startsWith('/api/credentials')) {
    // In a real implementation, you'd verify the JWT token here
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }
  }

  // Check for required environment variables on API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    try {
      // Basic environment validation
      if (!process.env.ENCRYPTION_KEY) {
        return NextResponse.json(
          { error: 'Server configuration error' },
          { status: 500 }
        )
      }
    } catch (error) {
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/:path*']
}
