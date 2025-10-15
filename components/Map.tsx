"use client"

import "leaflet/dist/leaflet.css"
import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { ZoomControl } from "react-leaflet"
import MarkerClusterGroup from "react-leaflet-markercluster"

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  {
    ssr: false,
  }
)

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  {
    ssr: false,
  }
)

interface MapProps {
  children?: React.ReactNode
}

export default function Map({ children }: MapProps) {
  const [mounted, setMounted] = useState(false)
  const [userLocation, setUserLocation] = useState<[number, number] | null>(
    null
  )

  useEffect(() => {
    setMounted(true)

    // Try to get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation([pos.coords.latitude, pos.coords.longitude])
        },
        () => {
          console.warn("User denied location or error occurred")
        }
      )
    }
  }, [])

  if (!mounted) return null

  return (
    <MapContainer
      center={[12.8797, 121.774]}
      zoom={6}
      minZoom={3}
      maxBounds={[
        [-90, -180],
        [90, 180],
      ]}
      maxZoom={19}
      maxBoundsViscosity={1.0}
      scrollWheelZoom={true}
      zoomControl={false}
      className="h-screen"
    >
      <ZoomControl position="bottomleft" />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        noWrap={true}
      />
      {children}
    </MapContainer>
  )
}
