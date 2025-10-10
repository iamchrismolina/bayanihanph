"use client"

import { useIntl } from "@/app/[lang]/intl-provider"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const pathname = usePathname()
  const locale = pathname.split("/")[1]
  const { t } = useIntl()
  const router = useRouter()

  if (!t) return <div>Loading Translations...</div>

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      // The url which will be included in the email. This URL needs to be configured in your redirect URLs in the Supabase dashboard at https://supabase.com/dashboard/project/_/auth/url-configuration
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      })
      if (error) throw error
      setSuccess(true)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {success ? (
        <Card>
          <button
            className="self-start"
            onClick={() => router.push(`/${locale}`)}
          >
            {pathname !== `/${locale}` && (
              <ArrowLeft
                color="white"
                className="ml-2 mt-2 cursor-pointer opacity-20"
              />
            )}
          </button>
          <CardHeader>
            <CardTitle className="text-2xl">
              {t.components.forgotPasswordForm.check_your_email_title}
            </CardTitle>
            <CardDescription>
              {
                t.components.forgotPasswordForm
                  .password_reset_instructions_sent_description
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {t.components.forgotPasswordForm.password_reset_email_message}
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <button
            className="self-start"
            onClick={() => router.push(`/${locale}`)}
          >
            {pathname !== `/${locale}` && (
              <ArrowLeft
                color="white"
                className="ml-2 mt-2 cursor-pointer opacity-20"
              />
            )}
          </button>
          <CardHeader>
            <CardTitle className="text-2xl">
              {t.components.forgotPasswordForm.reset_your_password_title}
            </CardTitle>
            <CardDescription>
              {t.components.forgotPasswordForm.reset_password_description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleForgotPassword}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">{t.commons.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading
                    ? `${t.components.forgotPasswordForm.sending_button}`
                    : `${t.components.forgotPasswordForm.send_reset_email_button}`}
                </Button>
              </div>
              <div className="mt-4 text-center text-sm">
                {t.components.forgotPasswordForm.already_have_account_text}{" "}
                <Link
                  href={`/${locale}/auth/login`}
                  className="underline underline-offset-4"
                >
                  {t.commons.login}
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
