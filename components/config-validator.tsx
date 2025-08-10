'use client'

import { useEffect, useState } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertTriangle, CheckCircle } from 'lucide-react'

interface ConfigStatus {
  status: 'healthy' | 'unhealthy'
  services: Record<string, boolean>
  error?: string
}

export function ConfigValidator() {
  const [config, setConfig] = useState<ConfigStatus | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkConfig = async () => {
      try {
        const response = await fetch('/api/health')
        const data = await response.json()
        setConfig(data)
      } catch (error) {
        setConfig({
          status: 'unhealthy',
          services: {},
          error: 'Failed to check configuration'
        })
      } finally {
        setLoading(false)
      }
    }

    checkConfig()
  }, [])

  if (loading) return null

  if (!config || config.status === 'unhealthy') {
    return (
      <Alert variant="destructive" className="mb-4">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Configuration Error</AlertTitle>
        <AlertDescription>
          {config?.error || 'Please check your environment variables configuration.'}
        </AlertDescription>
      </Alert>
    )
  }

  const missingServices = Object.entries(config.services)
    .filter(([_, status]) => !status)
    .map(([service]) => service)

  if (missingServices.length > 0) {
    return (
      <Alert variant="destructive" className="mb-4">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Missing Configuration</AlertTitle>
        <AlertDescription>
          Missing environment variables for: {missingServices.join(', ')}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Alert className="mb-4 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
      <CheckCircle className="h-4 w-4 text-green-600" />
      <AlertTitle className="text-green-800 dark:text-green-200">Configuration Valid</AlertTitle>
      <AlertDescription className="text-green-700 dark:text-green-300">
        All required environment variables are configured.
      </AlertDescription>
    </Alert>
  )
}
