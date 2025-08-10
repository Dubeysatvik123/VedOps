'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Cloud, Shield, GitBranch, Monitor, Zap, Bot, Lock, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'AI-Powered Agents',
    description: 'Ten mythological AI agents handle every aspect of your DevSecOps pipeline',
    color: 'from-purple-500 to-blue-500'
  },
  {
    icon: Cloud,
    title: 'Multi-Cloud Support',
    description: 'Deploy seamlessly across AWS, GCP, and Azure with intelligent optimization',
    color: 'from-blue-500 to-green-500'
  },
  {
    icon: Shield,
    title: 'Advanced Security',
    description: 'Continuous security scanning with SAST, DAST, and compliance monitoring',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: GitBranch,
    title: 'Smart CI/CD',
    description: 'Automated pipelines that learn and adapt to your development patterns',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Monitor,
    title: 'Real-time Monitoring',
    description: 'Comprehensive monitoring and alerting with predictive analytics',
    color: 'from-green-500 to-blue-500'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Deploy in minutes, not hours, with our optimized automation',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Lock,
    title: 'Secure by Design',
    description: 'Zero-trust architecture with end-to-end encryption',
    color: 'from-gray-700 to-blue-900'
  },
  {
    icon: TrendingUp,
    title: 'Cost Optimization',
    description: 'AI-driven cost analysis and optimization recommendations',
    color: 'from-purple-400 to-pink-400'
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Divine Features
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Embrace the power of mythological automation. Each feature is crafted 
            to bring divine efficiency to your development workflow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              viewport={{ once: true }}
            >
              <Card className="h-full holographic hover:mythological-glow transition-all duration-300">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-orbitron">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
