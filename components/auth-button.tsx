"use client"

import { createClient } from "@/lib/supabase/client"
import { JwtPayload } from "@supabase/auth-js"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { LogoutButton } from "./logout-button"
import { Button } from "./ui/button"

export function AuthButton() {
  const supabase = createClient()
  const [user, setUser] = useState<JwtPayload | null>(null)
  const pathname = usePathname()
  const locale = pathname.split("/")[1]

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getClaims()
      setUser(data?.claims ?? null)
    }

    getUser()
  }, [supabase])

  return user ? (
    <div className="flex items-center gap-4">
      Hey, {user.email}!
      <LogoutButton />
    </div>
  ) : (
    <div className="flex gap-2">
      <Button asChild size="sm" variant={"outline"}>
        <Link href={`/${locale}/auth/login`}>Sign in</Link>
      </Button>
      <Button asChild size="sm" variant={"default"}>
        <Link href={`/${locale}/auth/sign-up`}>Sign up</Link>
      </Button>
    </div>
  )
}
