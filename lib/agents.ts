export interface Agent {
  id: string
  name: string
  deity: string
  role: string
  description: string
  avatar: string
  color: string
  powers: string[]
  isActive: boolean
}

export const agents: Agent[] = [
  {
    id: 'krishna',
    name: 'Krishna',
    deity: 'Krishna',
    role: 'Strategic Planner',
    description: 'Orchestrates cost optimization and cloud infrastructure strategy',
    avatar: '/krishna-blue-avatar.png',
    color: 'from-blue-500 to-purple-600',
    powers: ['Cost Optimization', 'Cloud Strategy', 'Resource Planning'],
    isActive: true
  },
  {
    id: 'vishwakarma',
    name: 'Vishwakarma',
    deity: 'Vishwakarma',
    role: 'Infrastructure Architect',
    description: 'Provisions and manages cloud infrastructure with Terraform',
    avatar: '/vishwakarma-golden-avatar.png',
    color: 'from-yellow-500 to-orange-600',
    powers: ['Terraform IaC', 'Cloud Provisioning', 'Architecture Design'],
    isActive: false
  },
  {
    id: 'agni',
    name: 'Agni',
    deity: 'Agni',
    role: 'CI/CD Master',
    description: 'Manages continuous integration and deployment pipelines',
    avatar: '/agni-fire-deity.png',
    color: 'from-red-500 to-pink-600',
    powers: ['GitHub Actions', 'Pipeline Automation', 'Build Management'],
    isActive: false
  },
  {
    id: 'hanuman',
    name: 'Hanuman',
    deity: 'Hanuman',
    role: 'Debug Warrior',
    description: 'Identifies and resolves bugs and performance issues',
    avatar: '/hanuman-orange-avatar.png',
    color: 'from-orange-500 to-red-500',
    powers: ['Bug Detection', 'Performance Testing', 'Code Analysis'],
    isActive: false
  },
  {
    id: 'yama',
    name: 'Yama',
    deity: 'Yama',
    role: 'Security Guardian',
    description: 'Enforces security policies and vulnerability scanning',
    avatar: '/yama-deity-dark-blue.png',
    color: 'from-gray-700 to-blue-900',
    powers: ['SAST/DAST', 'Security Scanning', 'Compliance'],
    isActive: false
  },
  {
    id: 'saraswati',
    name: 'Saraswati',
    deity: 'Saraswati',
    role: 'Documentation Sage',
    description: 'Generates comprehensive documentation and API specs',
    avatar: '/saraswati-white-lotus.png',
    color: 'from-purple-400 to-pink-400',
    powers: ['Auto Documentation', 'OpenAPI Generation', 'README Creation'],
    isActive: false
  },
  {
    id: 'narada',
    name: 'Narada',
    deity: 'Narada',
    role: 'Monitoring Messenger',
    description: 'Monitors systems and delivers real-time alerts',
    avatar: '/narada-sage-deity-avatar-golden.png',
    color: 'from-green-500 to-blue-500',
    powers: ['Grafana/Prometheus', 'Real-time Monitoring', 'Alert Management'],
    isActive: false
  },
  {
    id: 'durga',
    name: 'Durga',
    deity: 'Durga',
    role: 'Anomaly Detector',
    description: 'Detects anomalies and patterns in system logs',
    avatar: '/durga-powerful-avatar.png',
    color: 'from-red-600 to-purple-700',
    powers: ['Log Analysis', 'Anomaly Detection', 'Pattern Recognition'],
    isActive: false
  },
  {
    id: 'kalki',
    name: 'Kalki',
    deity: 'Kalki',
    role: 'Incident Responder',
    description: 'Responds to incidents and automates recovery processes',
    avatar: '/kalki-avatar-white-horse-warrior.png',
    color: 'from-indigo-500 to-purple-600',
    powers: ['Incident Response', 'Auto Recovery', 'Disaster Management'],
    isActive: false
  },
  {
    id: 'brahma',
    name: 'Brahma',
    deity: 'Brahma',
    role: 'Learning Oracle',
    description: 'Learns from past deployments to improve future pipelines',
    avatar: '/brahma-lotus-avatar.png',
    color: 'from-yellow-400 to-orange-500',
    powers: ['Reinforcement Learning', 'Pipeline Optimization', 'Predictive Analysis'],
    isActive: false
  }
]
