"use client"

import { useAuth } from "@/app/[lang]/auth-provider"
import { useIntl } from "@/app/[lang]/intl-provider"
import { Separator } from "@/components/ui/separator"
import { createClient } from "@/lib/supabase/client"
import { ShelterStatus } from "@/types/shelter"
import { AlertCircle, CheckCircle, ThumbsUp } from "lucide-react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { useState } from "react"
import AlertButton from "./alert-button"

const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
})

interface PopupCustomProps {
  publicId?: string
  name: string
  address: string
  status: ShelterStatus
  lat: number
  lng: number
  capacity: number
  currentOccupancy: number
  description?: string
  isVerified: boolean
  confirmations: number
}

export default function PopupCustom({
  publicId,
  name,
  address,
  status,
  lat,
  lng,
  capacity,
  currentOccupancy,
  description,
  isVerified,
  confirmations,
}: PopupCustomProps) {
  const [localConfirmations, setLocalConfirmations] = useState(confirmations)
  const [displayConfirmModal, setDisplayConfirmModal] = useState(false)
  const supabase = createClient()
  const { currentUser } = useAuth()
  const { t } = useIntl()

  if (!t) return <div>Loading Translations...</div>

  async function confirmShelter(shelterId: string, userId: string) {
    const { error } = await supabase
      .from("shelter_confirmations")
      .insert({ shelter_id: shelterId, user_id: userId })
      .select()

    setLocalConfirmations((prev) => (prev += 1))
    if (error) {
      console.error("Confirm error: ", error.message)
    }
  }

  async function unconfirmShelter(shelterId: string, userId: string) {
    const { error } = await supabase
      .from("shelter_confirmations")
      .delete()
      .eq("shelter_id", shelterId)
      .eq("user_id", userId)

    setLocalConfirmations((prev) => (prev -= 1))
    if (error) {
      console.error("Unconfirm error: ", error.message)
    }
  }

  async function toggleConfirmation(shelterId: string, userId: string) {
    const { data: existing, error } = await supabase
      .from("shelter_confirmations")
      .select("*")
      .eq("shelter_id", shelterId)
      .eq("user_id", userId)
      .maybeSingle()

    if (error) {
      console.error(error.message)
      return
    }

    if (existing) {
      await unconfirmShelter(shelterId, userId)
    } else {
      await confirmShelter(shelterId, userId)
    }
  }

  return (
    <>
      <Popup autoClose={true} closeOnClick={true}>
        <div className="p-2 w-64 text-sm">
          {/* Title row with verification badge */}
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-bold text-base">{name}</h3>
            {isVerified ? (
              <span className="flex items-center text-green-600 text-xs font-semibold gap-1">
                <CheckCircle className="text-green-600" size={14} />{" "}
                {t.commons.verified}
              </span>
            ) : (
              <span className="flex items-center text-gray-500 text-xs gap-1">
                <AlertCircle className="text-yellow-600" size={14} />{" "}
                {t.commons.unverified}
              </span>
            )}
          </div>

          {/* Address */}
          <p className="text-gray-600 mb-2">{address}</p>

          {/* Status and occupancy */}
          <div className="space-y-1">
            <p>
              <span className="font-semibold">{t.commons.status}:</span>{" "}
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
              <span className="font-semibold">{t.commons.occupancy}:</span>{" "}
              {currentOccupancy} / {capacity}
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${(currentOccupancy / capacity) * 100}%` }}
              />
            </div>

            {/* Coordinates small */}
            <p className="text-xs text-gray-500">
              [{lat.toFixed(3)}, {lng.toFixed(3)}]
            </p>
          </div>

          {/* Optional description */}
          {description && (
            <p className="mt-2 text-gray-700 text-sm">
              <span className="font-semibold">{t.commons.note}:</span>{" "}
              {description}
            </p>
          )}

          {/* Confirmations */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1 text-xs text-gray-600">
              <ThumbsUp size={14} className="text-blue-500" />
              <span>
                {localConfirmations} {t.commons.confirmations}
              </span>
            </div>
            {currentUser && publicId ? (
              <button
                onClick={() => setDisplayConfirmModal(true)}
                className="px-2 py-1 rounded bg-blue-500 text-white text-xs hover:bg-blue-600"
              >
                {t.commons.confirm}
              </button>
            ) : (
              <button className="px-2 py-1 rounded bg-muted-foreground text-white text-xs">
                {t.commons.confirm}
              </button>
            )}
          </div>

          <Separator className="my-2" />

          {/* External links */}
          <div className="flex gap-2 mt-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-2 py-1 rounded-md google-color text-white text-sm flex-1"
            >
              <Image
                src="/google-maps.svg"
                alt="Google Maps"
                width="4"
                height="4"
                className="w-4 h-4 bg-white rounded-full"
              />
              <span className="text-white">Google Maps</span>
            </a>
            <a
              href={`https://waze.com/ul?ll=${lat},${lng}&navigate=yes`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 justify-center py-1 rounded-md waze-color text-sm flex-1"
            >
              <Image
                src="/waze.svg"
                alt="Waze"
                className="w-4 h-4"
                width="4"
                height="4"
              />
              <span className="font-semibold text-black">Waze</span>
            </a>
          </div>
        </div>
      </Popup>
      {currentUser && publicId && (
        <AlertButton
          dialogOpen={displayConfirmModal}
          dialogOpenChange={setDisplayConfirmModal}
          title={t.components.popupCustom.confirm_shelter_title}
          description={t.components.popupCustom.confirm_shelter_description}
          cancelText={t.components.popupCustom.cancel_button}
          actionText={t.components.popupCustom.add_support_button}
          action={() => toggleConfirmation(publicId, currentUser.id)}
        />
      )}
    </>
  )
}
