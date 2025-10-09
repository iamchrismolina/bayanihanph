"use client"

import { useIntl } from "@/app/[lang]/intl-provider"
import EmergencyResources from "@/components/emergency-dialog"
import LanguageSwitcher from "@/components/language-switcher"
import { LoginForm } from "@/components/login-form"
import { SignUpForm } from "@/components/sign-up-form"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { generateShelterIcon } from "@/utils/generateShelterIcon"
import { DialogTitle } from "@radix-ui/react-dialog"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useShelters } from "./shelters-provider"

const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
)

const Map = dynamic(() => import("@/components/Map"), { ssr: false })
const PopupCustom = dynamic(() => import("@/components/popup-custom"))

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [displayOverlay, setDisplayOverlay] = useState(false)
  const { shelters } = useShelters()
  const { t } = useIntl()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null
  if (!t) return <div>Loading translations...</div>

  return (
    <main className="relative h-screen flex flex-col items-center">
      {/* HEADER */}
      <header className="fixed top-0 left-0 z-[500] w-full bg-white shadow-md p-4">
        <div className="grid grid-cols-3 items-center">
          {/* Left: Logo */}
          <div className="flex gap-2 items-center hover:cursor-pointer">
            <Link href="/" className="flex gap-2 items-center">
              <Image src="/logo-ph.svg" width="64" height="64" alt="App logo" />
              <h1 className="text-black font-semibold">CebuHelp</h1>
            </Link>
          </div>

          {/* Center: Title + description */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-800">
              {t.pages.home.header_title}
            </h2>
            <p className="text-gray-600 text-sm">
              {t.pages.home.header_description}
            </p>
          </div>

          {/* Right: Auth + language */}
          <div className="flex items-center justify-end gap-4">
            <Dialog onOpenChange={(val) => setDisplayOverlay(val)}>
              <DialogTrigger className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">
                {t.pages.home.dialog_signin}
              </DialogTrigger>
              <DialogContent className="z-[500] p-0 w-96 rounded-xl shadow-lg bg-white data-[state=open]:!animate-none data-[state=closed]:!animate-none">
                <DialogTitle hidden />
                <DialogDescription hidden />
                <LoginForm />
              </DialogContent>
            </Dialog>

            <Dialog onOpenChange={(val) => setDisplayOverlay(val)}>
              <DialogTrigger className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md text-sm hover:bg-blue-50">
                {t.pages.home.dialog_signup}
              </DialogTrigger>
              <DialogContent className="z-[500] p-0 w-96 rounded-xl shadow-lg bg-white data-[state=open]:!animate-none data-[state=closed]:!animate-none">
                <DialogTitle hidden />
                <DialogDescription hidden />
                <SignUpForm />
              </DialogContent>
            </Dialog>

            <LanguageSwitcher locales={["en-US", "ceb-PH", "fil-PH"]} />
          </div>
        </div>
      </header>

      {/* MAP */}
      <div className="w-full bg-gray-50">
        <Map>
          {shelters.map((shelter, idx) => {
            const icon = generateShelterIcon(
              shelter.status,
              shelter.currentOccupancy,
              shelter.capacity
            )
            return (
              <Marker key={idx} position={shelter} icon={icon}>
                <PopupCustom {...shelter} description={shelter.description} />
              </Marker>
            )
          })}
        </Map>
      </div>

      {/* FOOTER with Emergency Resources */}
      <footer
        className="fixed left-0 bottom-0 z-[400] w-full h-20 
        bg-gradient-to-t from-gray-100 via-white/90 to-transparent 
        flex justify-center items-center"
      >
        <EmergencyResources />
      </footer>

      {/* Overlay */}
      <div
        className={`${
          displayOverlay ? "fixed inset-0 z-[400]" : "hidden"
        } bg-black/30 backdrop-blur-sm`}
      ></div>
    </main>
  )
}
