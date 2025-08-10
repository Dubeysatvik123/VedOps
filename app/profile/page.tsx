'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { User, Shield, Key, Bell, Cloud, Github, Save, Eye, EyeOff, Trash2 } from 'lucide-react'
import { CredentialsService } from '@/lib/credentials'
import { useUserStore } from '@/lib/store'
import { toast } from 'sonner'

export default function ProfilePage() {
  const [showKeys, setShowKeys] = useState(false)
  const [notifications, setNotifications] = useState({
    deployment: true,
    security: true,
    cost: false,
    performance: true
  })

  const [credentials, setCredentials] = useState<Record<string, any>>({})
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useUserStore()

  const handleSaveCredentials = async (provider: string, creds: Record<string, string>) => {
    if (!user) {
      toast.error('Please log in to save credentials')
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch('/api/credentials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          provider,
          credentials: creds,
          userId: user.uid
        })
      })

      const result = await response.json()
      
      if (result.success) {
        toast.success('Credentials saved successfully')
        // Refresh credentials display
        loadCredentials()
      } else {
        toast.error(result.error || 'Failed to save credentials')
      }
    } catch (error) {
      console.error('Error saving credentials:', error)
      toast.error('Failed to save credentials')
    } finally {
      setIsLoading(false)
    }
  }

  const loadCredentials = async () => {
    if (!user) return

    try {
      const providers = ['aws', 'gcp', 'azure']
      const credentialPromises = providers.map(async (provider) => {
        const response = await fetch(`/api/credentials?provider=${provider}&userId=${user.uid}`)
        const result = await response.json()
        return { provider, credentials: result.credentials }
      })

      const results = await Promise.all(credentialPromises)
      const credentialsMap = results.reduce((acc, { provider, credentials }) => {
        acc[provider] = credentials
        return acc
      }, {} as Record<string, any>)

      setCredentials(credentialsMap)
    } catch (error) {
      console.error('Error loading credentials:', error)
    }
  }

  // Load credentials on component mount
  useEffect(() => {
    loadCredentials()
  }, [user])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16 p-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-orbitron text-3xl font-bold mb-2">
              <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                Profile Settings
              </span>
            </h1>
            <p className="text-muted-foreground">
              Manage your account, credentials, and agent preferences
            </p>
          </div>

          <Tabs defaultValue="account" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="account" className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Account</span>
              </TabsTrigger>
              <TabsTrigger value="credentials" className="flex items-center space-x-2">
                <Key className="w-4 h-4" />
                <span>Credentials</span>
              </TabsTrigger>
              <TabsTrigger value="agents" className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Agents</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
              </TabsTrigger>
            </TabsList>

            {/* Account Tab */}
            <TabsContent value="account">
              <Card className="holographic">
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>
                    Update your personal information and account settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" defaultValue="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" defaultValue="Doe" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="john.doe@example.com" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization</Label>
                    <Input id="organization" placeholder="Your organization" />
                  </div>
                  
                  <Button className="bg-gradient-to-r from-purple-500 to-blue-500">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Credentials Tab */}
            <TabsContent value="credentials">
              <div className="space-y-6">
                {/* Cloud Providers */}
                <Card className="holographic">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Cloud className="w-5 h-5" />
                      <span>Cloud Provider Credentials</span>
                    </CardTitle>
                    <CardDescription>
                      Securely store your cloud provider access keys
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* AWS */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                            AWS
                          </div>
                          <div>
                            <div className="font-semibold">Amazon Web Services</div>
                            <div className="text-sm text-muted-foreground">Connected</div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                          Active
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-13">
                        <div className="space-y-2">
                          <Label>Access Key ID</Label>
                          <div className="relative">
                            <Input 
                              type={showKeys ? "text" : "password"}
                              value={credentials.aws?.accessKeyId || ''}
                              onChange={(e) => setCredentials(prev => ({
                                ...prev,
                                aws: { ...prev.aws, accessKeyId: e.target.value }
                              }))}
                              placeholder="AKIA..."
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Secret Access Key</Label>
                          <div className="relative">
                            <Input 
                              type={showKeys ? "text" : "password"}
                              value={credentials.aws?.secretAccessKey || ''}
                              onChange={(e) => setCredentials(prev => ({
                                ...prev,
                                aws: { ...prev.aws, secretAccessKey: e.target.value }
                              }))}
                              placeholder="Secret key..."
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    {/* GCP */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                            GCP
                          </div>
                          <div>
                            <div className="font-semibold">Google Cloud Platform</div>
                            <div className="text-sm text-muted-foreground">Not Connected</div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Connect</Button>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    {/* Azure */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                            AZ
                          </div>
                          <div>
                            <div className="font-semibold">Microsoft Azure</div>
                            <div className="text-sm text-muted-foreground">Not Connected</div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">Connect</Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4">
                      <Button
                        variant="outline"
                        onClick={() => setShowKeys(!showKeys)}
                      >
                        {showKeys ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                        {showKeys ? 'Hide' : 'Show'} Keys
                      </Button>
                      <Button className="bg-gradient-to-r from-purple-500 to-blue-500">
                        <Save className="w-4 h-4 mr-2" />
                        Save Credentials
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* GitHub Token */}
                <Card className="holographic">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Github className="w-5 h-5" />
                      <span>GitHub Integration</span>
                    </CardTitle>
                    <CardDescription>
                      Connect your GitHub account for repository access
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Personal Access Token</Label>
                      <div className="flex space-x-2">
                        <Input 
                          type={showKeys ? "text" : "password"}
                          placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                          className="flex-1"
                        />
                        <Button variant="outline">
                          <Github className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Required scopes: repo, read:user, user:email
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Agents Tab */}
            <TabsContent value="agents">
              <Card className="holographic">
                <CardHeader>
                  <CardTitle>Agent Preferences</CardTitle>
                  <CardDescription>
                    Configure your AI agents and their behavior
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[
                    { name: 'Krishna', role: 'Strategic Planner', enabled: true },
                    { name: 'Vishwakarma', role: 'Infrastructure', enabled: true },
                    { name: 'Agni', role: 'CI/CD Master', enabled: true },
                    { name: 'Hanuman', role: 'Debug Warrior', enabled: false },
                    { name: 'Yama', role: 'Security Guardian', enabled: true }
                  ].map((agent, index) => (
                    <div key={agent.name} className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{agent.name}</div>
                        <div className="text-sm text-muted-foreground">{agent.role}</div>
                      </div>
                      <Switch defaultChecked={agent.enabled} />
                    </div>
                  ))}
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Agent Model Preferences</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Primary LLM</Label>
                        <Input defaultValue="GPT-4" />
                      </div>
                      <div className="space-y-2">
                        <Label>Fallback LLM</Label>
                        <Input defaultValue="Claude-3" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card className="holographic">
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>
                    Choose when and how you want to be notified
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[
                    { 
                      key: 'deployment',
                      title: 'Deployment Updates', 
                      description: 'Get notified about deployment progress and completion',
                      checked: notifications.deployment
                    },
                    { 
                      key: 'security',
                      title: 'Security Alerts', 
                      description: 'Immediate alerts for security vulnerabilities',
                      checked: notifications.security
                    },
                    { 
                      key: 'cost',
                      title: 'Cost Optimization', 
                      description: 'Weekly reports on cost savings and recommendations',
                      checked: notifications.cost
                    },
                    { 
                      key: 'performance',
                      title: 'Performance Issues', 
                      description: 'Alerts when performance degrades beyond thresholds',
                      checked: notifications.performance
                    }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="font-semibold">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{item.description}</div>
                      </div>
                      <Switch 
                        checked={item.checked}
                        onCheckedChange={(checked) => 
                          setNotifications(prev => ({ ...prev, [item.key]: checked }))
                        }
                      />
                    </div>
                  ))}
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold">Notification Channels</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Email Notifications</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Slack Integration</span>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Discord Webhooks</span>
                        <Switch />
                      </div>
                    </div>
                  </div>
                  
                  <Button className="bg-gradient-to-r from-purple-500 to-blue-500">
                    <Save className="w-4 h-4 mr-2" />
                    Save Preferences
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
