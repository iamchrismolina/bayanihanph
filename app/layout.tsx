import { Toaster } from "@/components/ui/sonner"
import { createClient } from "@/lib/supabase/server"
import { type ShelterWithConfirmations } from "@/types/shelter"
import { snakeToCamel } from "@/utils/caseConverter"
import type { Metadata } from "next"
import { ThemeProvider } from "next-themes"
import { Geist } from "next/font/google"
import AuthProvider from "./auth-provider"
import "./globals.css"
import SheltersProvider from "./shelters-provider"

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "CebuHelp – Bayanihan in Times of Need",
  description:
    "CebuHelp connects people to nearby shelters, resources, and updates — built with bayanihan in mind.",
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
})

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const supabase = await createClient()
  const { data: sheltersConfirmations, error } = await supabase
    .from("shelters")
    .select(`*, shelter_confirmations (id, shelter_id, user_id, created_at)`)

  if (error) {
    return null
  }

  const camelCasedSheltersConfirmations = sheltersConfirmations.map(
    (shelterConfirmations) => snakeToCamel(shelterConfirmations)
  )

  const sheltersOnly = camelCasedSheltersConfirmations
    .map((shelter: ShelterWithConfirmations) => {
      shelter.confirmations = shelter.shelterConfirmations.length
      return shelter
    })
    .map(({ shelterConfirmations, ...shelters }) => shelters)

  const initialShelters = sheltersOnly

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <SheltersProvider initialShelters={initialShelters ?? []}>
              {children}
            </SheltersProvider>
          </AuthProvider>
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
