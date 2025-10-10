"use client"

import { createClient } from "@/lib/supabase/client"
import { type User } from "@/types/user"
import { createContext, useContext, useEffect, useState } from "react"

type AuthContext = {
  currentUser?: User | null
  setUser: (newUser: User) => void
  removeUser: () => void
}

const AuthContext = createContext<AuthContext | undefined>(undefined)

interface AuthProviderProps {
  children: React.ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | undefined | null>(null)
  const supabase = createClient()

  useEffect(() => {
    async function getSession() {
      try {
        const { data, error } = await supabase.auth.getSession()
        if (error) throw error

        if (data.session?.user) {
          const authUser = data.session.user
          const loggedUser: User = {
            id: authUser.id,
            phone: authUser.phone,
            role: (authUser as any).role, // Supabase default user doesn’t have role, adjust if custom
            email: authUser.email,
          }
          setUser(loggedUser)
        } else {
          removeUser()
        }
      } catch (error: unknown) {
        console.error(
          error instanceof Error ? error.message : "An error occurred"
        )
      }
    }

    getSession()

    // 🔥 Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const authUser = session.user
        const loggedUser: User = {
          id: authUser.id,
          phone: authUser.phone,
          email: authUser.email,
          role:
            (authUser as any).role ??
            (authUser.app_metadata?.role as string | undefined),
        }

        setUser(loggedUser)
      } else {
        removeUser()
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [supabase])

  const setUser = (newUser: User) => {
    setCurrentUser(newUser)
  }

  const removeUser = () => {
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider value={{ currentUser, setUser, removeUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }

  return context
}
