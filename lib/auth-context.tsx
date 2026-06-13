'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'

interface AuthContextValue {
  isLoggedIn: boolean
  user: User | null
  userEmail: string | null
  hydrated: boolean
  login: (email: string, password: string) => Promise<{ error: string | null }>
  loginWithGoogle: (next?: string) => Promise<void>
  logout: () => Promise<void>
  signUp: (
    email: string,
    password: string,
    metadata?: Record<string, string>
  ) => Promise<{ error: string | null; needsConfirmation?: boolean }>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    // Hydrate from existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setHydrated(true)
    })

    // Keep in sync with auth state changes (sign-in, sign-out, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const login = useCallback(
    async (email: string, password: string) => {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      return { error: error?.message ?? null }
    },
    [supabase]
  )

  const loginWithGoogle = useCallback(
    async (next = '/') => {
      const callbackUrl = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: callbackUrl },
      })
    },
    [supabase]
  )

  const logout = useCallback(async () => {
    await supabase.auth.signOut()
  }, [supabase])

  const signUp = useCallback(
    async (email: string, password: string, metadata?: Record<string, string>) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: metadata },
      })

      if (error) {
        // Log full details so the developer can diagnose in DevTools
        console.error('[Supabase signUp error]', {
          message: error.message,
          status: (error as { status?: number }).status,
          code: (error as { code?: string }).code,
          raw: error,
        })
        return { error: error.message }
      }

      // Some Supabase configurations return null user/session instead of an error
      // when email signups are disabled — surface that explicitly
      if (!data.user) {
        console.error('[Supabase signUp] null user returned without an error — email signups may be disabled in the Supabase dashboard.')
        return { error: 'Sign-ups are currently disabled. Please contact support.' }
      }

      return { error: null, needsConfirmation: !data.session }
    },
    [supabase]
  )

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!user,
        user,
        userEmail: user?.email ?? null,
        hydrated,
        login,
        loginWithGoogle,
        logout,
        signUp,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
