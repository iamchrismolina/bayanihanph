import { ShelterStatus } from "@/app/types/shelter"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import dynamic from "next/dynamic"

const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
})

interface PopupCustomProps {
  name: string
  address: string
  status: ShelterStatus
  lat: number
  lng: number
  capacity: number
  currentOccupancy: number
  description: string | undefined
}

export default function PopupCustom({
  name,
  address,
  status,
  lat,
  lng,
  capacity,
  currentOccupancy,
  description,
}: PopupCustomProps) {
  return (
    <Popup>
      <div className="p-2 w-60 text-sm">
        <h3 className="font-bold text-base mb-1">{name}</h3>
        <p className="text-gray-600 mb-2">{address}</p>

        <div className="space-y-1">
          <p>
            <span className="font-semibold">Status:</span>{" "}
            <span
              className={`px-2 py-0.5 rounded text-white text-xs ${
                status === "OPEN"
                  ? "bg-green-500"
                  : status === "MAINTENANCE"
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            >
              {status}
            </span>
          </p>
          <p>
            <span className="font-semibold">Occupancy:</span> {currentOccupancy}{" "}
            / {capacity}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${(currentOccupancy / capacity) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-500">
            Coordinates: [{lat.toFixed(3)}, {lng.toFixed(3)}]
          </p>
        </div>

        {description && (
          <p className="mt-2 text-gray-700 text-sm">
            <span className="font-semibold">Description:</span> {description}
          </p>
        )}
        <Separator />
        <div className="flex gap-2 mt-3">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1 rounded-md google-color text-white text-sm"
          >
            <span className="bg-white rounded-full">
              <img
                src="/google-maps.svg"
                alt="Google Maps"
                className="w-4 h-4"
              />
            </span>
            <span className="text-white">Google Maps</span>
          </a>
          <a
            href={`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1 rounded-md waze-color text-white text-sm"
          >
            <span className="px-1 rounded-md">
              <img src="/waze.svg" alt="Waze" className="w-4 h-4" />
            </span>
            <span className="text-black font-semibold">Waze</span>
          </a>
        </div>
      </div>
    </Popup>
  )
}
