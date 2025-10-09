"use client"

import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { usePathname, useRouter } from "next/navigation"
import { toast } from "sonner"

export function LogoutButton() {
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname.split("/")[1]

  const logout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success("Successfully logged out")
    router.push(`/${locale}`)
  }

  return <Button onClick={logout}>Logout</Button>
}
