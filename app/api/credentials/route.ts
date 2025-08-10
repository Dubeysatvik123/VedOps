import { NextRequest, NextResponse } from 'next/server'
import { adminAuth } from '@/lib/firebase-admin'
import { sql } from '@/lib/database'
import { encrypt, decrypt, maskCredential } from '@/lib/encryption'
import { v4 as uuidv4 } from 'uuid'

async function verifyAuth(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    throw new Error('No valid authorization header')
  }

  const idToken = authHeader.split('Bearer ')[1]
  const decodedToken = await adminAuth.verifyIdToken(idToken)
  return decodedToken
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    const { provider, credentials } = await request.json()

    if (!provider || !credentials) {
      return NextResponse.json(
        { error: 'Provider and credentials are required' },
        { status: 400 }
      )
    }

    // Encrypt credentials
    const encryptedCredentials = {
      encrypted: encrypt(JSON.stringify(credentials))
    }

    // Store or update credentials
    await sql`
      INSERT INTO user_credentials (id, user_id, provider, credentials, is_active)
      VALUES (${uuidv4()}, ${user.uid}, ${provider}, ${JSON.stringify(encryptedCredentials)}, true)
      ON CONFLICT (user_id, provider) 
      DO UPDATE SET 
        credentials = ${JSON.stringify(encryptedCredentials)},
        is_active = true,
        updated_at = CURRENT_TIMESTAMP
    `

    return NextResponse.json({
      success: true,
      message: 'Credentials stored successfully',
      provider,
    })
  } catch (error: any) {
    console.error('Credentials storage error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to store credentials' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    const { searchParams } = new URL(request.url)
    const provider = searchParams.get('provider')

    if (provider) {
      // Get specific provider credentials
      const [cred] = await sql`
        SELECT * FROM user_credentials 
        WHERE user_id = ${user.uid} AND provider = ${provider} AND is_active = true
      `

      if (!cred) {
        return NextResponse.json({ credentials: null })
      }

      try {
        const decryptedCreds = JSON.parse(decrypt(cred.credentials.encrypted))
        const maskedCreds = Object.entries(decryptedCreds).reduce((acc, [key, value]) => {
          acc[key] = maskCredential(value as string)
          return acc
        }, {} as Record<string, string>)

        return NextResponse.json({ credentials: maskedCreds })
      } catch (error) {
        return NextResponse.json({ credentials: null })
      }
    } else {
      // Get all user credentials (masked)
      const credentials = await sql`
        SELECT provider, is_active, created_at FROM user_credentials 
        WHERE user_id = ${user.uid}
        ORDER BY created_at DESC
      `

      return NextResponse.json({
        success: true,
        credentials: credentials.map(cred => ({
          provider: cred.provider,
          isActive: cred.is_active,
          createdAt: cred.created_at,
        })),
      })
    }
  } catch (error: any) {
    console.error('Credentials fetch error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch credentials' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    const { provider } = await request.json()

    if (!provider) {
      return NextResponse.json(
        { error: 'Provider is required' },
        { status: 400 }
      )
    }

    await sql`
      DELETE FROM user_credentials 
      WHERE user_id = ${user.uid} AND provider = ${provider}
    `

    return NextResponse.json({
      success: true,
      message: 'Credentials deleted successfully',
    })
  } catch (error: any) {
    console.error('Credentials deletion error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to delete credentials' },
      { status: 500 }
    )
  }
}
