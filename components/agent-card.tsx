'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Agent } from '@/lib/agents'
import Image from 'next/image'

interface AgentCardProps {
  agent: Agent
  index: number
  onClick?: () => void
}

export function AgentCard({ agent, index, onClick }: AgentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      viewport={{ once: true }}
      className="cursor-pointer"
      onClick={onClick}
    >
      <Card className={`agent-card h-full bg-gradient-to-br ${agent.color} relative overflow-hidden group`}>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <CardHeader className="relative z-10 text-white">
          <div className="flex items-center space-x-4">
            <motion.div
              className="relative"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src={agent.avatar || "/placeholder.svg"}
                alt={agent.name}
                width={64}
                height={64}
                className="rounded-full ring-2 ring-white/50"
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-white/20"
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </motion.div>
            <div>
              <h3 className="font-orbitron font-bold text-xl">{agent.deity}</h3>
              <p className="text-white/80 text-sm">{agent.role}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative z-10 text-white">
          <p className="text-white/90 mb-4 text-sm">{agent.description}</p>
          <div className="flex flex-wrap gap-2">
            {agent.powers.slice(0, 3).map((power, i) => (
              <Badge key={i} variant="secondary" className="bg-white/20 text-white border-white/30 text-xs">
                {power}
              </Badge>
            ))}
          </div>
          <motion.div
            className="absolute top-2 right-2"
            animate={{ 
              opacity: agent.isActive ? [0.5, 1, 0.5] : 0.3,
              scale: agent.isActive ? [1, 1.2, 1] : 1 
            }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <div className={`w-3 h-3 rounded-full ${agent.isActive ? 'bg-green-400' : 'bg-gray-400'}`} />
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
