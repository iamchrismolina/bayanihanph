"use client"

import { createClient } from "@/lib/supabase/client"
import { type User } from "@/types/user"
import { createContext, useContext, useEffect, useState } from "react"
import { toast } from "sonner"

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
  const [sessionToken, setSessionToken] = useState<string | undefined>()
  const supabase = createClient()

  useEffect(() => {
    async function getSession() {
      try {
        const { data, error } = await supabase.auth.getSession()
        console.log("11110 ", data)

        if (error) throw error

        if (data.session?.user) {
          const authUser = data.session.user
          const loggedUser = {
            id: authUser.id,
            phone: authUser.phone,
            role: authUser.role,
            email: authUser.email,
          }
          setUser(loggedUser)
          setSessionToken(data.session.access_token)
        }
      } catch (error: unknown) {
        console.error(
          error instanceof Error ? error.message : "An error occurred"
        )
      }
    }

    getSession()
  }, [])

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
