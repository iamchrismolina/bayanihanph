import { Toaster } from "@/components/ui/sonner"
import { createClient } from "@/lib/supabase/server"
import { type ShelterWithConfirmations } from "@/types/shelter"
import { snakeToCamel } from "@/utils/caseConverter"
import type { Metadata } from "next"
import { ThemeProvider } from "next-themes"
import { Geist } from "next/font/google"
import "../globals.css"
import AuthProvider from "./auth-provider"
import { getDictionary } from "./dictionaries"
import IntlProvider from "./intl-provider"
import SheltersProvider from "./shelters-provider"

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "BayanihanPH – Bayanihan in Times of Need",
  description:
    "BayanihanPH connects people to nearby shelters, resources, and updates — built with bayanihan in mind.",
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
})

export async function generateStaticParams() {
  return [{ lang: "en-US" }, { lang: "ceb-PH" }, { lang: "fil-PH" }]
}

export default async function RootLayout({
  params,
  children,
}: Readonly<{
  params: Promise<{ lang: string }>
  children: React.ReactNode
}>) {
  const { lang } = await params
  const dict = await getDictionary(lang as "en-US" | "ceb-PH" | "fil-PH")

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
    .map(
      ({ shelterConfirmations: _shelterConfirmations, ...shelters }) => shelters
    )

  const initialShelters = sheltersOnly

  return (
    <html lang={(await params).lang} suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <IntlProvider dict={dict}>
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
        </IntlProvider>
      </body>
    </html>
  )
}
