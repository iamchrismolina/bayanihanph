"use client"

import { type ShelterStatus } from "@/types/shelter"

let L: any
if (typeof window !== "undefined") {
  L = require("leaflet")
}

const generateShelterIcon = (
  status: ShelterStatus,
  currentOccupancy: number,
  capacity: number
) => {
  if (!L) return null
  if (typeof window === undefined) return null

  delete (L.Icon.Default.prototype as any)._getIconUrl

  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "/marker-icon-2x.png",
    iconUrl: "/marker-icon.png",
    shadowUrl: "/marker-shadow.png",
  })

  const iconProps = {
    OPEN: {
      color: "bg-green-500",
      svg: "/house-high.svg",
    },
    MAINTENANCE: {
      color: "bg-yellow-500",
      svg: "/house-medium.svg",
    },
    CLOSED: {
      color: "bg-red-500",
      svg: "/house-low.svg",
    },
  }
  const currentIconProp = iconProps[status]

  const newIcon = L.divIcon({
    className: "",
    html: `
              <div class="flex items-center justify-center rounded-full ${currentIconProp.color} text-white font-bold shadow-lg min-w-10 h-10 px-2 relative">
              <span class="text-sm whitespace-nowrap">${currentOccupancy}/${capacity}</span>
              <img src="${currentIconProp.svg}" class="absolute w-4 h-4 bottom-0 right-0 opacity-80" />
            </div>
            `,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -24],
  })
  return newIcon
}

export { generateShelterIcon }
