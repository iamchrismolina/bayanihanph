"use client"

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
                Thank you for signing up!
              </CardTitle>
              <CardDescription>Check your email to confirm</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                You&apos;ve successfully signed up. Please check your email to
                confirm your account before signing in.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
