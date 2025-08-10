'use client'

import { useState, useCallback } from 'react'
import { useAuth } from './use-auth'

export function useApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { getAuthHeaders } = useAuth()

  const apiCall = useCallback(async (
    endpoint: string,
    options: RequestInit = {}
  ) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
          ...options.headers,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'API call failed')
      }

      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }, [getAuthHeaders])

  // Project methods
  const createProject = useCallback((projectData: any) => 
    apiCall('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    }), [apiCall])

  const getProjects = useCallback(() => 
    apiCall('/projects'), [apiCall])

  // Deployment methods
  const createDeployment = useCallback((projectId: string) => 
    apiCall('/deployments', {
      method: 'POST',
      body: JSON.stringify({ projectId }),
    }), [apiCall])

  const getDeployments = useCallback(() => 
    apiCall('/deployments'), [apiCall])

  const getDeploymentStatus = useCallback((deploymentId: string) => 
    apiCall(`/deployments/${deploymentId}/status`), [apiCall])

  // Credentials methods
  const storeCredentials = useCallback((provider: string, credentials: any) => 
    apiCall('/credentials', {
      method: 'POST',
      body: JSON.stringify({ provider, credentials }),
    }), [apiCall])

  const getCredentials = useCallback((provider?: string) => 
    apiCall(`/credentials${provider ? `?provider=${provider}` : ''}`), [apiCall])

  const deleteCredentials = useCallback((provider: string) => 
    apiCall('/credentials', {
      method: 'DELETE',
      body: JSON.stringify({ provider }),
    }), [apiCall])

  return {
    loading,
    error,
    createProject,
    getProjects,
    createDeployment,
    getDeployments,
    getDeploymentStatus,
    storeCredentials,
    getCredentials,
    deleteCredentials,
  }
}
