import { NextResponse } from 'next/server'
import { initializeDatabase } from '@/lib/database'

export async function POST() {
  try {
    // Check if API secret is provided for security
    if (process.env.NODE_ENV === 'production' && !process.env.API_SECRET_KEY) {
      return NextResponse.json(
        { error: 'API secret required for database initialization' },
        { status: 403 }
      )
    }

    await initializeDatabase()

    return NextResponse.json({
      success: true,
      message: 'Database initialized successfully',
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error('Database initialization failed:', error)
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    )
  }
}
