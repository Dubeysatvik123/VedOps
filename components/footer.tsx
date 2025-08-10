'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Twitter, Linkedin, Mail, Zap } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="w-8 h-8 text-purple-500" />
              <span className="font-orbitron font-bold text-xl bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                VedOps
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              DevSecOps-as-a-Service platform powered by mythological AI agents. 
              Where ancient wisdom meets modern automation.
            </p>
            <p className="font-orbitron text-purple-400 text-sm">
              "Code is Karma. Agents are Dharma."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-muted-foreground hover:text-purple-500 transition-colors text-sm">
                Home
              </Link>
              <Link href="/#features" className="block text-muted-foreground hover:text-purple-500 transition-colors text-sm">
                Features
              </Link>
              <Link href="/#agents" className="block text-muted-foreground hover:text-purple-500 transition-colors text-sm">
                Agents
              </Link>
              <Link href="/dashboard" className="block text-muted-foreground hover:text-purple-500 transition-colors text-sm">
                Dashboard
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex space-x-4">
              {[
                { icon: Github, href: 'https://github.com/vedops' },
                { icon: Twitter, href: 'https://twitter.com/vedops' },
                { icon: Linkedin, href: 'https://linkedin.com/company/vedops' },
                { icon: Mail, href: 'mailto:contact@vedops.dev' },
              ].map(({ icon: Icon, href }, index) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-purple-500 transition-colors"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 VedOps. All rights reserved. Built with divine inspiration.
          </p>
        </div>
      </div>
    </footer>
  )
}
