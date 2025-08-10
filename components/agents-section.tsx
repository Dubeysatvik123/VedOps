'use client'

import { motion } from 'framer-motion'
import { AgentCard } from '@/components/agent-card'
import { agents } from '@/lib/agents'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Agent } from '@/lib/agents'
import Image from 'next/image'

export function AgentsSection() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)

  return (
    <section id="agents" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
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
              Meet Your AI Agents
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Each agent embodies the wisdom and power of ancient deities, 
            bringing divine automation to modern DevSecOps challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {agents.map((agent, index) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              index={index}
              onClick={() => setSelectedAgent(agent)}
            />
          ))}
        </div>

        {/* Agent Detail Modal */}
        <Dialog open={!!selectedAgent} onOpenChange={() => setSelectedAgent(null)}>
          <DialogContent className="max-w-2xl">
            {selectedAgent && (
              <>
                <DialogHeader>
                  <div className="flex items-center space-x-4 mb-4">
                    <Image
                      src={selectedAgent.avatar || "/placeholder.svg"}
                      alt={selectedAgent.name}
                      width={80}
                      height={80}
                      className="rounded-full"
                    />
                    <div>
                      <DialogTitle className="text-2xl font-orbitron">
                        {selectedAgent.deity}
                      </DialogTitle>
                      <p className="text-lg text-muted-foreground">{selectedAgent.role}</p>
                    </div>
                  </div>
                </DialogHeader>
                
                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedAgent.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold mb-3">Divine Powers:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAgent.powers.map((power, i) => (
                        <Badge key={i} variant="secondary" className="text-sm">
                          {power}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${selectedAgent.isActive ? 'bg-green-400' : 'bg-gray-400'}`} />
                    <span className="text-sm text-muted-foreground">
                      {selectedAgent.isActive ? 'Currently Active' : 'Awaiting Activation'}
                    </span>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
