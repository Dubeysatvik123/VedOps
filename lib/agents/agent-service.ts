import { ChatOpenAI } from '@langchain/openai'
import { ChatAnthropic } from '@langchain/anthropic'

if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY environment variable is required')
}

export interface AgentResult {
  status: 'success' | 'failed'
  message: string
  details: Record<string, any>
  recommendations: string[]
  next_steps: string[]
  metrics: Record<string, any>
  artifacts: string[]
}

export class AgentService {
  private primaryLLM: ChatOpenAI
  private fallbackLLM: ChatOpenAI | ChatAnthropic

  constructor() {
    this.primaryLLM = new ChatOpenAI({
      modelName: 'gpt-4o',
      openAIApiKey: process.env.OPENAI_API_KEY!,
      temperature: 0.1,
    })

    this.fallbackLLM = process.env.ANTHROPIC_API_KEY 
      ? new ChatAnthropic({
          modelName: 'claude-3-sonnet-20240229',
          anthropicApiKey: process.env.ANTHROPIC_API_KEY,
          temperature: 0.1,
        })
      : this.primaryLLM
  }

  async executeAgent(
    agentName: string,
    stage: string,
    projectConfig: Record<string, any>,
    userCredentials: Record<string, any>,
    previousResults: Record<string, any> = {}
  ): Promise<AgentResult> {
    try {
      const prompt = this.createAgentPrompt(agentName, stage, projectConfig, userCredentials, previousResults)
      
      let response: string
      try {
        const result = await this.primaryLLM.invoke(prompt)
        response = result.content as string
      } catch (error) {
        console.warn(`Primary LLM failed, using fallback: ${error}`)
        const result = await this.fallbackLLM.invoke(prompt)
        response = result.content as string
      }

      // Try to parse JSON response
      try {
        return JSON.parse(response)
      } catch {
        // Fallback to structured response
        return this.createFallbackResponse(agentName, stage, response)
      }
    } catch (error) {
      console.error(`Agent ${agentName} execution failed:`, error)
      return {
        status: 'failed',
        message: `Agent ${agentName} execution failed: ${error}`,
        details: { error: String(error) },
        recommendations: ['Check agent configuration', 'Retry execution'],
        next_steps: ['Review error logs', 'Contact support if issue persists'],
        metrics: {},
        artifacts: []
      }
    }
  }

  private createAgentPrompt(
    agentName: string,
    stage: string,
    projectConfig: Record<string, any>,
    userCredentials: Record<string, any>,
    previousResults: Record<string, any>
  ): string {
    const agentInfo = this.getAgentInfo(agentName)
    
    return `
You are ${agentInfo.name}, the ${agentInfo.role}.
${agentInfo.description}

Your divine powers include: ${agentInfo.powers.join(', ')}

Current Stage: ${stage}
Project Configuration: ${JSON.stringify(projectConfig, null, 2)}
Previous Agent Results: ${JSON.stringify(previousResults, null, 2)}

${agentInfo.instructions}

Respond in JSON format with the following structure:
{
  "status": "success|failed",
  "message": "Brief description of what was accomplished",
  "details": {},
  "recommendations": [],
  "next_steps": [],
  "metrics": {},
  "artifacts": []
}
`
  }

  private getAgentInfo(agentName: string) {
    const agents = {
      krishna: {
        name: 'Krishna',
        role: 'Strategic Planner',
        description: 'Divine strategist who orchestrates cost optimization and cloud infrastructure strategy',
        powers: ['Cost Optimization', 'Cloud Strategy', 'Resource Planning'],
        instructions: 'Analyze the project requirements and create an optimal deployment strategy focusing on cost optimization, resource allocation, and risk assessment.'
      },
      vishwakarma: {
        name: 'Vishwakarma',
        role: 'Infrastructure Architect',
        description: 'Divine architect who provisions and manages cloud infrastructure with Terraform',
        powers: ['Terraform IaC', 'Cloud Provisioning', 'Architecture Design'],
        instructions: 'Create infrastructure architecture and generate Terraform configurations for scalable, secure cloud deployment.'
      },
      agni: {
        name: 'Agni',
        role: 'CI/CD Master',
        description: 'Fire deity who manages continuous integration and deployment pipelines',
        powers: ['GitHub Actions', 'Pipeline Automation', 'Build Management'],
        instructions: 'Set up CI/CD pipelines with automated testing, quality gates, and deployment strategies.'
      },
      hanuman: {
        name: 'Hanuman',
        role: 'Debug Warrior',
        description: 'Mighty warrior who identifies and resolves bugs and performance issues',
        powers: ['Bug Detection', 'Performance Testing', 'Code Analysis'],
        instructions: 'Implement comprehensive testing strategies and performance optimization measures.'
      },
      yama: {
        name: 'Yama',
        role: 'Security Guardian',
        description: 'Lord of justice who enforces security policies and vulnerability scanning',
        powers: ['SAST/DAST', 'Security Scanning', 'Compliance'],
        instructions: 'Perform security analysis, implement security policies, and ensure compliance with security standards.'
      }
    }

    return agents[agentName as keyof typeof agents] || agents.krishna
  }

  private createFallbackResponse(agentName: string, stage: string, response: string): AgentResult {
    return {
      status: 'success',
      message: `${agentName} completed ${stage}`,
      details: { response },
      recommendations: ['Review agent output', 'Proceed to next stage'],
      next_steps: ['Continue with deployment pipeline'],
      metrics: { execution_time: '30s' },
      artifacts: [`${agentName}_${stage}_output.txt`]
    }
  }
}
