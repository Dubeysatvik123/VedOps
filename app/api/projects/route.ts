import { NextRequest, NextResponse } from 'next/server'
import { adminAuth } from '@/lib/firebase-admin'
import { sql } from '@/lib/database'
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
    const { name, description, repositoryUrl, cloudProvider, strategyPrompt } = await request.json()

    if (!name || !cloudProvider) {
      return NextResponse.json(
        { error: 'Name and cloud provider are required' },
        { status: 400 }
      )
    }

    const projectId = uuidv4()
    const config = {
      strategyPrompt,
      cloudProvider,
      repositoryUrl,
    }

    await sql`
      INSERT INTO projects (id, user_id, name, description, repository_url, cloud_provider, config)
      VALUES (${projectId}, ${user.uid}, ${name}, ${description || ''}, ${repositoryUrl || ''}, ${cloudProvider}, ${JSON.stringify(config)})
    `

    const [project] = await sql`
      SELECT * FROM projects WHERE id = ${projectId}
    `

    return NextResponse.json({
      success: true,
      project: {
        id: project.id,
        name: project.name,
        description: project.description,
        repositoryUrl: project.repository_url,
        cloudProvider: project.cloud_provider,
        status: project.status,
        createdAt: project.created_at,
        updatedAt: project.updated_at,
      },
    })
  } catch (error: any) {
    console.error('Project creation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create project' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)

    const projects = await sql`
      SELECT * FROM projects 
      WHERE user_id = ${user.uid}
      ORDER BY created_at DESC
    `

    return NextResponse.json({
      success: true,
      projects: projects.map(project => ({
        id: project.id,
        name: project.name,
        description: project.description,
        repositoryUrl: project.repository_url,
        cloudProvider: project.cloud_provider,
        status: project.status,
        createdAt: project.created_at,
        updatedAt: project.updated_at,
      })),
    })
  } catch (error: any) {
    console.error('Projects fetch error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}
