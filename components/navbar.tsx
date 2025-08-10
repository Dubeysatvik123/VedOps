'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/lib/theme'
import { useUserStore } from '@/lib/store'
import { Sun, Moon, Menu, X, Zap } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { isDark, toggleTheme } = useThemeStore()
  const { user, isAuthenticated } = useUserStore()

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative">
              <Zap className="w-8 h-8 text-purple-500" />
              <motion.div
                className="absolute inset-0 bg-purple-500 rounded-full blur-lg opacity-20"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
            <span className="font-orbitron font-bold text-xl bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              VedOps
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-purple-500 transition-colors">
              Home
            </Link>
            <Link href="/#features" className="text-foreground hover:text-purple-500 transition-colors">
              Features
            </Link>
            <Link href="/#agents" className="text-foreground hover:text-purple-500 transition-colors">
              Agents
            </Link>
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="text-foreground hover:text-purple-500 transition-colors">
                  Dashboard
                </Link>
                <Link href="/profile" className="text-foreground hover:text-purple-500 transition-colors">
                  Profile
                </Link>
              </>
            ) : (
              <Link href="/auth" className="text-foreground hover:text-purple-500 transition-colors">
                Login
              </Link>
            )}
          </div>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="relative overflow-hidden"
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDark ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.div>
            </Button>

            {!isAuthenticated && (
              <div className="hidden md:block">
                <Button asChild className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
                  <Link href="/auth">Get Started</Link>
                </Button>
              </div>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0 }}
        className="md:hidden overflow-hidden bg-background/95 backdrop-blur-lg border-b border-border/50"
      >
        <div className="px-4 py-4 space-y-2">
          <Link
            href="/"
            className="block py-2 text-foreground hover:text-purple-500 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/#features"
            className="block py-2 text-foreground hover:text-purple-500 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Features
          </Link>
          <Link
            href="/#agents"
            className="block py-2 text-foreground hover:text-purple-500 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Agents
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                href="/dashboard"
                className="block py-2 text-foreground hover:text-purple-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/profile"
                className="block py-2 text-foreground hover:text-purple-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Profile
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/auth"
                className="block py-2 text-foreground hover:text-purple-500 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <div className="pt-2">
                <Button asChild className="w-full bg-gradient-to-r from-purple-500 to-blue-500">
                  <Link href="/auth">Get Started</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.nav>
  )
}
