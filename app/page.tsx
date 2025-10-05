"use client"

import { DeployButton } from "@/components/deploy-button"
import { LoginForm } from "@/components/login-form"
import { SignUpForm } from "@/components/sign-up-form"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DialogTitle } from "@radix-ui/react-dialog"
import { LatLngExpression } from "leaflet"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useMapEvents } from "react-leaflet"
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
)
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
})

const Map = dynamic(() => import("@/components/Map"), { ssr: false })

interface AddMarker {
  addMarker: (pos: LatLngExpression) => void
}

function HandleClick({ addMarker }: AddMarker) {
  const map = useMapEvents({
    dblclick: (e) => {
      e.popup
      console.log("1222 ", e)
      addMarker(e.latlng)
    },
    popupopen: (e) => {
      e.popup.setContent("HELLO").openOn(map)
    },
  })

  return null
}

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [shelterPositions, setShelterPositions] = useState<LatLngExpression[]>(
    []
  )
  const [displayOverlay, setDisplayOverlay] = useState(false)

  useEffect(() => {
    setMounted(true)
  })

  if (!mounted) return null

  const addMarker = (pos: LatLngExpression) => {
    setShelterPositions((prev) => [...shelterPositions, pos])
  }

  return (
    <main className="relative h-screen flex flex-col items-center">
      <nav className="fixed left-0 z-[1000] flex w-full justify-center h-16 ">
        <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
          <div className="flex gap-5 items-center font-semibold">
            <Link href={"/"}>Next.js Supabase Starter</Link>
            <div className="flex items-center gap-2">
              <DeployButton />
            </div>
          </div>
          <div className="relative flex gap-4">
            <Dialog onOpenChange={(val) => setDisplayOverlay(val)}>
              <DialogTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-8 rounded-md px-3 text-xs border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground">
                Sign in
              </DialogTrigger>
              <DialogContent className="z-[1300] p-0 w-full w-96 data-[state=open]:!animate-none data-[state=closed]:!animate-none">
                <DialogTitle hidden />
                <DialogDescription hidden />
                <LoginForm className="bg-transparent" />
              </DialogContent>
            </Dialog>
            <Dialog onOpenChange={(val) => setDisplayOverlay(val)}>
              <DialogTrigger className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-8 rounded-md px-3 text-xs bg-primary text-primary-foreground shadow hover:bg-primary/90">
                <DialogTitle hidden />
                <DialogDescription hidden />
                Sign up
              </DialogTrigger>
              <DialogContent className="z-[1300] p-0 w-96 data-[state=open]:!animate-none data-[state=closed]:!animate-none">
                <SignUpForm className="bg-transparent" />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </nav>
      <div className="w-full bg-green-200">
        <Map>
          <HandleClick addMarker={addMarker} />
          {shelterPositions.map((shelterPosition, idx) => (
            <Marker key={idx} position={shelterPosition}>
              <Popup>You are here</Popup>
            </Marker>
          ))}
        </Map>
      </div>

      <footer className="fixed left-0 bottom-0 z-[1000] w-full h-32 bg-transparent flex justify-center items-center">
        {mounted && (
          <button className="p-4 rounded-full bg-black text-white cursor-pointer">
            Set Location
          </button>
        )}
      </footer>
      <div
        className={`${
          displayOverlay
            ? "fixed left-0 top-0 z-[1100] w-screen h-screen"
            : "static"
        } bg-white/20 `}
      ></div>
    </main>
  )
}
