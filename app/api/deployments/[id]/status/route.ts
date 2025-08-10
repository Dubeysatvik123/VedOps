import { NextRequest, NextResponse } from 'next/server'
import { adminAuth } from '@/lib/firebase-admin'
import { sql } from '@/lib/database'

async function verifyAuth(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    throw new Error('No valid authorization header')
  }

  const idToken = authHeader.split('Bearer ')[1]
  const decodedToken = await adminAuth.verifyIdToken(idToken)
  return decodedToken
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await verifyAuth(request)
    const deploymentId = params.id

    const [deployment] = await sql`
      SELECT d.*, p.name as project_name
      FROM deployments d
      JOIN projects p ON d.project_id = p.id
      WHERE d.id = ${deploymentId} AND d.user_id = ${user.uid}
    `

    if (!deployment) {
      return NextResponse.json(
        { error: 'Deployment not found' },
        { status: 404 }
      )
    }

    // Get agent executions
    const agentExecutions = await sql`
      SELECT * FROM agent_executions 
      WHERE deployment_id = ${deploymentId}
      ORDER BY created_at ASC
    `

    return NextResponse.json({
      success: true,
      deployment: {
        id: deployment.id,
        projectId: deployment.project_id,
        projectName: deployment.project_name,
        status: deployment.status,
        stage: deployment.stage,
        progress: deployment.progress,
        logs: deployment.logs,
        agentResults: deployment.agent_results,
        costEstimate: deployment.cost_estimate,
        securityScore: deployment.security_score,
        createdAt: deployment.created_at,
        updatedAt: deployment.updated_at,
        agentExecutions: agentExecutions.map(exec => ({
          id: exec.id,
          agentName: exec.agent_name,
          status: exec.status,
          executionTime: exec.execution_time,
          createdAt: exec.created_at,
        })),
      },
    })
  } catch (error: any) {
    console.error('Deployment status error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to fetch deployment status' },
      { status: 500 }
    )
  }
}
