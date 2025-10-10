"use client"

import L from "leaflet"
import { useEffect } from "react"
import { useMap } from "react-leaflet"

function LocateUser() {
  const map = useMap()

  useEffect(() => {
    if (!map) return

    // Trigger browser geolocation
    map.locate({ setView: true, maxZoom: 16 })

    // When found, add marker + center
    map.on("locationfound", (e: L.LocationEvent) => {
      L.marker(e.latlng).addTo(map).bindPopup("You are here").openPopup()
    })

    // Handle errors
    map.on("locationerror", (err) => {
      console.error("Geolocation failed:", err.message)
    })
  }, [map])

  return null
}

export default LocateUser
