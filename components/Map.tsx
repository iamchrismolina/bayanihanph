"use client"

import "leaflet/dist/leaflet.css"
import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { ZoomControl } from "react-leaflet"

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

  useEffect(() => {
    setMounted(true)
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
