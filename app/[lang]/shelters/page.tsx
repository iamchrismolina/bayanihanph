"use client"

import { useIntl } from "@/app/[lang]/intl-provider"
import { useShelters } from "@/app/[lang]/shelters-provider"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { generateShelterIcon } from "@/utils/generateShelterIcon"
import { X } from "lucide-react"
import dynamic from "next/dynamic"
import { useState } from "react"
import { useMapEvents } from "react-leaflet"
import ShelterForm from "./_components/form"
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
)
const PopupCustom = dynamic(() => import("@/components/popup-custom"))
const Map = dynamic(() => import("@/components/Map"), { ssr: false })

type AddMarker = {
  getShelterDetails: (latitude: number, longitude: number) => void
}

function HandleClick({ getShelterDetails }: AddMarker) {
  useMapEvents({
    click: (e) => {
      getShelterDetails(e.latlng.lat, e.latlng.lng)
    },
  })

  return null
}

export default function ShelterPage() {
  const [isEnableMarker, setIsEnableMarker] = useState(false)
  const [isOpenShelterModal, setIsOpenShelterModal] = useState(false)

  const [latitude, setLatitude] = useState(0)
  const [longitude, setLongitude] = useState(0)

  const { shelters } = useShelters()
  const { t } = useIntl()

  if (!t) return <div>Loading Translations...</div>

  const handleKeyboardEvent = (key: string): void => {
    if (key.toLocaleLowerCase() === "escape") {
      setIsEnableMarker(false)
    }
  }

  const getShelterDetails = (latitude: number, longitude: number) => {
    setLatitude(latitude)
    setLongitude(longitude)
    setIsOpenShelterModal(true)
  }

  return (
    <main
      className={`${
        isEnableMarker ? "custom-cursor" : ""
      } relative h-screen flex flex-col items-center`}
    >
      <div className="w-full bg-green-200">
        <Map>
          {isEnableMarker && (
            <HandleClick getShelterDetails={getShelterDetails} />
          )}
          {shelters.map((shelter, idx) => {
            const icon = generateShelterIcon(
              shelter.status,
              shelter.currentOccupancy,
              shelter.capacity
            )
            return (
              <Marker
                key={idx}
                position={[shelter.lat, shelter.lng]}
                icon={icon}
              >
                <PopupCustom
                  {...shelter}
                  publicId={shelter.publicId}
                  description={shelter.description}
                />
              </Marker>
            )
          })}
        </Map>

        <footer className="fixed left-0 bottom-0 z-[400] w-full h-32 bg-transparent flex justify-center items-center">
          <button
            className={`hidden md:block ${
              isEnableMarker ? "animate-pulse bg-red-500" : "bg-green-500"
            } p-4 rounded-full text-white cursor-pointer`}
            onKeyDown={(e) => handleKeyboardEvent(e.key)}
            onClick={() => setIsEnableMarker((prev) => !prev)}
          >
            {isEnableMarker
              ? `${t.pages.shelters.toggle_off_set_location}`
              : `${t.pages.shelters.toggle_on_set_location}`}
          </button>
          <button
            className={`md:hidden ${
              isEnableMarker ? "animate-pulse bg-red-500" : "bg-green-500"
            } p-4 rounded-full text-xs text-white cursor-pointer`}
            onKeyDown={(e) => handleKeyboardEvent(e.key)}
            onClick={() => setIsEnableMarker((prev) => !prev)}
          >
            {isEnableMarker
              ? `${t.pages.shelters.toggle_off_set_location}`
              : `${t.pages.shelters.toggle_on_set_location}`}
          </button>
        </footer>
      </div>
      <Dialog
        open={isOpenShelterModal}
        onOpenChange={(val) => setIsOpenShelterModal(val)}
      >
        <DialogContent className="z-[2500] data-[state=open]:!animate-none data-[state=closed]:!animate-none items-center bg-neutral-50 shadow-xl rounded-xl  max-h-fit md:h-fit min-w-full md:min-w-fit rounded-none lg:max-h-min py-4 px-0 lg:!px-0 lg!p-0 lg:!max-w-2xl bg-white sm:max-w-lg lg:rounded-xl">
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none">
            <X className="h-4 w-4 text-black" />
          </DialogClose>
          <DialogHeader className="!p-0 !m-0">
            <DialogTitle className="!p-0 self-center md:text-lg lg:text-2xl font-semibold text-black">
              {t.pages.shelters.add_new_shelter_title}
            </DialogTitle>
            <DialogDescription className="self-center md:text-xs lg:text-base md:font-thin lg:font-normal text-muted-foreground">
              {t.pages.shelters.add_new_shelter_description}
            </DialogDescription>
          </DialogHeader>
          <ShelterForm
            latitude={latitude}
            longitude={longitude}
            displayShelterModal={setIsOpenShelterModal}
          />
        </DialogContent>
      </Dialog>
    </main>
  )
}
