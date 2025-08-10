'use client'

import { useEffect, useState } from 'react'
import { User, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useUserStore } from '@/lib/store'

export function useAuth() {
  const [loading, setLoading] = useState(true)
  const { user, setUser } = useUserStore()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Get ID token for API calls
        const idToken = await user.getIdToken()
        localStorage.setItem('idToken', idToken)
      } else {
        localStorage.removeItem('idToken')
      }
      setUser(user)
      setLoading(false)
    })

    return unsubscribe
  }, [setUser])

  const signIn = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      const idToken = await result.user.getIdToken()
      localStorage.setItem('idToken', idToken)
      return { user: result.user, error: null }
    } catch (error) {
      return { user: null, error: error as Error }
    }
  }

  const signUp = async (email: string, password: string, displayName?: string) => {
    try {
      // Register with backend first
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, displayName }),
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error)
      }

      // Sign in with the created user
      const result = await signInWithEmailAndPassword(auth, email, password)
      const idToken = await result.user.getIdToken()
      localStorage.setItem('idToken', idToken)
      
      return { user: result.user, error: null }
    } catch (error) {
      return { user: null, error: error as Error }
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      localStorage.removeItem('idToken')
      return { error: null }
    } catch (error) {
      return { error: error as Error }
    }
  }

  const getAuthHeaders = () => {
    const idToken = localStorage.getItem('idToken')
    return idToken ? { Authorization: `Bearer ${idToken}` } : {}
  }

  return {
    user,
    loading,
    signIn,
    signUp,
    logout,
    getAuthHeaders,
  }
}
