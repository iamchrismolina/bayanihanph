"use client"

import { createClient } from "@/lib/supabase/client"
import { type EmailOtpType } from "@supabase/supabase-js"
import { redirect, usePathname } from "next/navigation"
import { type NextRequest } from "next/server"

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const token_hash = searchParams.get("token_hash")
  const type = searchParams.get("type") as EmailOtpType | null
  const pathname = usePathname()
  const locale = pathname.split("/")[1]
  const next = searchParams.get("next") ?? `/${locale}`

  if (token_hash && type) {
    const getConfirm = async () => {
      const supabase = await createClient()

      const { error } = await supabase.auth.verifyOtp({
        type,
        token_hash,
      })
      if (!error) {
        // redirect user to specified redirect URL or root of app
        redirect(next)
      } else {
        // redirect the user to an error page with some instructions
        redirect(`/${locale}/auth/error?error=${error?.message}`)
      }
    }

    getConfirm()
  }

  // redirect the user to an error page with some instructions
  redirect(`/${locale}/auth/error?error=No token hash or type`)
}
