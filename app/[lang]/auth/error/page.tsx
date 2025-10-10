"use client"

import { useIntl } from "@/app/[lang]/intl-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Page({
  searchParams,
}: {
  searchParams: { error?: string }
}) {
  const { t } = useIntl()
  const params = searchParams

  if (!t) return <div>Loading Translations...</div>

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                {t.pages.auth.error.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {params?.error ? (
                <p className="text-sm text-muted-foreground">
                  {t.pages.auth.error.code_error}: {params.error}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {t.pages.auth.error.unspecified_error}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
