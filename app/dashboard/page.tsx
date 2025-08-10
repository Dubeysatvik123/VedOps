'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Upload, Play, Pause, RotateCcw, Cloud, DollarSign, Shield, Activity, GitBranch, Terminal } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { useApi } from '@/hooks/use-api'
import { agents } from '@/lib/agents'
import { toast } from 'sonner'

export default function Dashboard() {
  const [selectedCloud, setSelectedCloud] = useState('')
  const [projectName, setProjectName] = useState('')
  const [repositoryUrl, setRepositoryUrl] = useState('')
  const [strategyPrompt, setStrategyPrompt] = useState('')
  const [currentDeployment, setCurrentDeployment] = useState<any>(null)
  const [projects, setProjects] = useState<any[]>([])
  const [deployments, setDeployments] = useState<any[]>([])

  const { user } = useAuth()
  const { 
    loading, 
    createProject, 
    getProjects, 
    createDeployment, 
    getDeployments, 
    getDeploymentStatus 
  } = useApi()

  useEffect(() => {
    if (user) {
      loadProjects()
      loadDeployments()
    }
  }, [user])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (currentDeployment && currentDeployment.status === 'running') {
      interval = setInterval(async () => {
        try {
          const data = await getDeploymentStatus(currentDeployment.id)
          if (data.success) {
            setCurrentDeployment(data.deployment)
            if (data.deployment.status !== 'running') {
              clearInterval(interval)
              loadDeployments() // Refresh deployments list
            }
          }
        } catch (error) {
          console.error('Failed to fetch deployment status:', error)
        }
      }, 3000)
    }
    return () => clearInterval(interval)
  }, [currentDeployment])

  const loadProjects = async () => {
    try {
      const data = await getProjects()
      if (data.success) {
        setProjects(data.projects)
      }
    } catch (error) {
      console.error('Failed to load projects:', error)
    }
  }

  const loadDeployments = async () => {
    try {
      const data = await getDeployments()
      if (data.success) {
        setDeployments(data.deployments)
      }
    } catch (error) {
      console.error('Failed to load deployments:', error)
    }
  }

  const handleCreateProject = async () => {
    if (!projectName || !selectedCloud) {
      toast.error('Please fill in project name and select cloud provider')
      return
    }

    try {
      const data = await createProject({
        name: projectName,
        repositoryUrl,
        cloudProvider: selectedCloud,
        strategyPrompt,
      })

      if (data.success) {
        toast.success('Project created successfully!')
        setProjectName('')
        setRepositoryUrl('')
        setStrategyPrompt('')
        setSelectedCloud('')
        loadProjects()
      }
    } catch (error) {
      toast.error('Failed to create project')
    }
  }

  const handleDeploy = async () => {
    if (projects.length === 0) {
      toast.error('Please create a project first')
      return
    }

    const project = projects[0] // Use first project for demo
    
    try {
      const data = await createDeployment(project.id)
      if (data.success) {
        setCurrentDeployment(data.deployment)
        toast.success('Deployment started!')
      }
    } catch (error) {
      toast.error('Failed to start deployment')
    }
  }

  const getActiveAgentCount = () => {
    if (!currentDeployment?.agentExecutions) return 0
    return currentDeployment.agentExecutions.filter((exec: any) => exec.status === 'completed').length
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16 p-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-orbitron text-3xl font-bold mb-2">
              <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                Brahmand UI
              </span>
            </h1>
            <p className="text-muted-foreground">
              Command center for your DevSecOps universe
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Control Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Project Configuration */}
              <Card className="holographic">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Upload className="w-5 h-5" />
                    <span>Project Configuration</span>
                  </CardTitle>
                  <CardDescription>
                    Create and configure your project for deployment
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="projectName">Project Name</Label>
                    <Input 
                      id="projectName" 
                      placeholder="My Awesome Project"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="repo">Repository URL</Label>
                    <Input 
                      id="repo" 
                      placeholder="https://github.com/user/repo.git"
                      value={repositoryUrl}
                      onChange={(e) => setRepositoryUrl(e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="cloud">Cloud Provider</Label>
                    <Select value={selectedCloud} onValueChange={setSelectedCloud}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cloud provider" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aws">Amazon Web Services</SelectItem>
                        <SelectItem value="gcp">Google Cloud Platform</SelectItem>
                        <SelectItem value="azure">Microsoft Azure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="strategy">Krishna's Strategy Prompt</Label>
                    <Textarea 
                      id="strategy"
                      placeholder="Describe your deployment goals: cost optimization, performance, security requirements..."
                      className="min-h-[100px]"
                      value={strategyPrompt}
                      onChange={(e) => setStrategyPrompt(e.target.value)}
                    />
                  </div>

                  <Button 
                    onClick={handleCreateProject}
                    disabled={loading}
                    className="bg-gradient-to-r from-green-500 to-blue-500"
                  >
                    {loading ? 'Creating...' : 'Create Project'}
                  </Button>
                </CardContent>
              </Card>

              {/* Deployment Status */}
              <Card className="holographic">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <Activity className="w-5 h-5" />
                      <span>Deployment Status</span>
                    </span>
                    <div className="flex space-x-2">
                      <Button 
                        onClick={handleDeploy}
                        disabled={loading || !projects.length || (currentDeployment?.status === 'running')}
                        className="bg-gradient-to-r from-green-500 to-blue-500"
                      >
                        {currentDeployment?.status === 'running' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        {currentDeployment?.status === 'running' ? 'Deploying' : 'Deploy'}
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Overall Progress</span>
                        <span className="text-sm text-muted-foreground">{currentDeployment?.progress || 0}%</span>
                      </div>
                      <Progress value={currentDeployment?.progress || 0} className="h-2" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-500">{getActiveAgentCount()}</div>
                        <div className="text-sm text-muted-foreground">Active Agents</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-500">
                          {currentDeployment?.status === 'completed' ? '✓' : 
                           currentDeployment?.status === 'failed' ? '✗' : '○'}
                        </div>
                        <div className="text-sm text-muted-foreground">Status</div>
                      </div>
                    </div>

                    {currentDeployment?.stage && (
                      <div className="text-center">
                        <Badge variant="outline" className="text-sm">
                          Current Stage: {currentDeployment.stage.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Agent Grid */}
              <Card className="holographic">
                <CardHeader>
                  <CardTitle>Divine Agents</CardTitle>
                  <CardDescription>
                    Your mythological AI agents working in harmony
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {agents.slice(0, 5).map((agent, index) => {
                      const isActive = index < getActiveAgentCount()
                      return (
                        <motion.div
                          key={agent.id}
                          className="relative"
                          animate={{ 
                            scale: isActive ? 1 : 0.9,
                            opacity: isActive ? 1 : 0.5 
                          }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <div className={`p-3 rounded-lg bg-gradient-to-r ${agent.color} text-white text-center`}>
                            <div className="text-xs font-semibold truncate">{agent.deity}</div>
                            <div className="text-[10px] opacity-80 truncate">{agent.role}</div>
                            <motion.div
                              className="w-2 h-2 bg-white rounded-full mx-auto mt-1"
                              animate={{ 
                                opacity: isActive ? [0.3, 1, 0.3] : 0.3
                              }}
                              transition={{ repeat: Infinity, duration: 1.5 }}
                            />
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Cost Estimation */}
              <Card className="holographic">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-sm">
                    <DollarSign className="w-4 h-4" />
                    <span>Cost Estimation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Monthly Est.</span>
                    <span className="font-semibold text-green-500">
                      ${currentDeployment?.costEstimate || '127.50'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Savings</span>
                    <span className="font-semibold text-blue-500">32%</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Krishna optimized for cost efficiency
                  </div>
                </CardContent>
              </Card>

              {/* Security Score */}
              <Card className="holographic">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-sm">
                    <Shield className="w-4 h-4" />
                    <span>Security Score</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-500 mb-2">
                      {currentDeployment?.securityScore || '98.5'}%
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                      Excellent
                    </Badge>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground text-center">
                    Yama reports no critical vulnerabilities
                  </div>
                </CardContent>
              </Card>

              {/* Recent Deployments */}
              <Card className="holographic">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-sm">
                    <GitBranch className="w-4 h-4" />
                    <span>Recent Deployments</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {deployments.slice(0, 3).map((deployment) => (
                    <div key={deployment.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          deployment.status === 'completed' ? 'bg-green-500' :
                          deployment.status === 'running' ? 'bg-yellow-500 animate-pulse' :
                          deployment.status === 'failed' ? 'bg-red-500' :
                          'bg-gray-400'
                        }`} />
                        <span className="text-sm truncate">{deployment.projectName}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {deployment.status}
                      </Badge>
                    </div>
                  ))}
                  {deployments.length === 0 && (
                    <div className="text-sm text-muted-foreground text-center">
                      No deployments yet
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Live Logs */}
              <Card className="holographic">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-sm">
                    <Terminal className="w-4 h-4" />
                    <span>Live Logs</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-black/10 dark:bg-black/30 rounded-md p-3 text-xs font-mono max-h-32 overflow-y-auto">
                    {currentDeployment?.status === 'running' ? (
                      <>
                        <div className="text-green-500">[Krishna] Strategic analysis complete ✓</div>
                        <div className="text-blue-500">[Vishwakarma] Infrastructure provisioning...</div>
                        <div className="text-orange-500">[Agni] Setting up CI/CD pipeline...</div>
                        <div className="text-purple-500">[Hanuman] Running test suites...</div>
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-yellow-500"
                        >
                          [Deployment] Agents activating...
                        </motion.div>
                      </>
                    ) : (
                      <div className="text-muted-foreground">
                        {currentDeployment?.status === 'completed' ? 'Deployment completed successfully!' :
                         currentDeployment?.status === 'failed' ? 'Deployment failed. Check logs.' :
                         'Ready to deploy...'}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
