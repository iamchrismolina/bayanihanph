"use client"

import { useIntl } from "@/app/[lang]/intl-provider"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"

export default function Page() {
  const router = useRouter()
  const pathname = usePathname()
  const locale = pathname.split("/")[1]
  const { t } = useIntl()

  if (!t) return <div>Loading Translations...</div>

  return (
    <div className="flex min-h-svh w-full bg-gray-950 items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <button
                className="self-start"
                onClick={() => router.push(`/${locale}`)}
              >
                <ArrowLeft
                  color="white"
                  className="-ml-1 cursor-pointer opacity-20"
                />
              </button>
              <CardTitle className="text-2xl">
                {t.pages.auth.signUpSuccess.title}
              </CardTitle>
              <CardDescription>
                {t.pages.auth.signUpSuccess.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {t.pages.auth.signUpSuccess.message}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
