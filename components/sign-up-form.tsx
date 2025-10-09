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

export function SignUpForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname.split("/")[1]
  const { t } = useIntl()

  if (!t) return <div>Loading Translations...</div>

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    if (password !== repeatPassword) {
      setError(`${t.components.signUpForm.passwords_do_not_match}`)
      setIsLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/shelters`,
        },
      })
      if (error) throw error
      router.push(`/${locale}/auth/sign-up-success`)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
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
          <CardTitle className="text-2xl">{t.commons.sign_up}</CardTitle>
          <CardDescription>
            {t.components.signUpForm.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp}>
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
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="repeat-password">
                    {t.components.signUpForm.repeat_password_label}
                  </Label>
                </div>
                <Input
                  id="repeat-password"
                  type="password"
                  required
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading
                  ? `${t.components.signUpForm.creating_account_button}`
                  : `${t.commons.sign_up}`}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              {t.components.signUpForm.already_have_account_text}{" "}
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
    </div>
  )
}
