"use client"

import { useIntl } from "@/app/[lang]/intl-provider"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { usePathname, useRouter } from "next/navigation"
import { toast } from "sonner"

export function LogoutButton() {
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname.split("/")[1]
  const { t } = useIntl()

  if (!t) return <div>Loading Translations...</div>

  const logout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success(`${t.components.logoutButton.success_message}`)
    router.push(`/${locale}`)
  }

  return (
    <>
      <Button
        onClick={logout}
        className="md:hidden bg-transparent w-full rounded-none shadow-none text-red-500 hover:text-red-600 font-medium"
      >
        {t.commons.logout}
      </Button>
      <Button onClick={logout} className="hidden md:block">
        {t.commons.logout}
      </Button>
    </>
  )
}
