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
import { toast } from "sonner"

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname.split("/")[1]
  const { t } = useIntl()

  if (!t) return <div>Loading Translations...</div>

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
      // Update this route to redirect to an authenticated route. The user already has an active session.

      toast.success(`${t.components.loginForm.successfully_logged_in}`)
      router.push(`/${locale}/shelters`)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
      toast.error(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <button
            className="self-start"
            onClick={() => router.push(`/${locale}`)}
          >
            {pathname !== `/${locale}` && (
              <ArrowLeft
                color="white"
                className="-ml-1 cursor-pointer opacity-20"
              />
            )}
          </button>
          <CardTitle className="text-2xl">{t.commons.login}</CardTitle>
          <CardDescription>
            {t.components.loginForm.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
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
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">{t.commons.password}</Label>
                  <Link
                    href={`/${locale}/auth/forgot-password`}
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    {t.components.loginForm.forgot_password_link}
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading
                  ? `${t.components.loginForm.logging_in_button}`
                  : "Login"}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              {t.components.loginForm.no_account_text}{" "}
              <Link
                href={`/${locale}/auth/sign-up`}
                className="underline underline-offset-4"
              >
                {t.commons.sign_up}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
