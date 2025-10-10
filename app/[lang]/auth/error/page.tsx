// app/[lang]/auth/error/page.tsx
import ErrorPageClient from "./page-client"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  // since it's a promise, you await it:
  const { error } = await searchParams
  return <ErrorPageClient error={error} />
}
