"use client"

import { createClient } from "@/lib/supabase/client"
import {
  type Shelter,
  type ShelterWithConfirmations,
  type UIShelter,
} from "@/types/shelter"
import { camelToSnake, snakeToCamel } from "@/utils/caseConverter"
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"
import { toast } from "sonner"

type SheltersContext = {
  shelters: UIShelter[]
  refreshShelters: () => Promise<void>
  postNewShelter: (newShelter: Shelter) => Promise<void>
  addShelter: (shelter: UIShelter) => void
  removeShelter: (id: string | number) => void
  replaceShelter: (id: string | number, updated: UIShelter) => void
}

const SheltersContext = createContext<SheltersContext | undefined>(undefined)

interface SheltersProviderProps {
  children: React.ReactNode
  initialShelters?: Shelter[]
}

export default function SheltersProvider({
  children,
  initialShelters = [],
}: SheltersProviderProps) {
  const [shelters, setShelters] = useState<UIShelter[]>(initialShelters)
  const supabase = createClient()

  const refreshShelters = useCallback(
    async function () {
      try {
        const { data: sheltersConfirmations, error } = await supabase
          .from("shelters")
          .select(
            `*, shelter_confirmations (id, shelter_id, user_id, created_at)`
          )

        if (error) throw error

        const camelCasedSheltersConfirmations = sheltersConfirmations.map(
          (shelterConfirmations) => snakeToCamel(shelterConfirmations)
        )

        const sheltersOnly = camelCasedSheltersConfirmations
          .map((shelter: ShelterWithConfirmations) => {
            shelter.confirmations = shelter.shelterConfirmations.length
            return shelter
          })
          .map(
            ({ shelterConfirmations: _shelterConfirmations, ...shelters }) =>
              shelters
          )

        setShelters((sheltersOnly as UIShelter[]) ?? [])
      } catch (error: unknown) {
        console.error(
          error instanceof Error ? error.message : `An error occurred ${error}`
        )
      }
    },
    [supabase]
  )

  const postNewShelter = async (newShelter: Shelter) => {
    const tempId = `temp-${Date.now()}`
    const optimisticShelter: UIShelter = {
      ...newShelter,
      id: `temp-${Date.now()}`,
      isSyncing: true,
    }

    addShelter(optimisticShelter)

    try {
      const snakedCasedShelter = camelToSnake(newShelter)

      const { data, error } = await supabase
        .from("shelters")
        .insert([snakedCasedShelter])
        .select()

      if (error) throw error

      if (data && data.length > 0) {
        replaceShelter(tempId, {
          ...snakeToCamel(data[0]),
          isSyncing: false,
        })
      }

      toast.success("Successfully added new shelter")
    } catch (error: unknown) {
      removeShelter(tempId)
      const errMsg =
        error instanceof Error ? error.message : "An error occurred"
      toast.error(errMsg)
    }
  }

  function addShelter(shelter: UIShelter) {
    setShelters((prev) => [...prev, shelter])
  }

  function removeShelter(id: string | number) {
    setShelters((prev) =>
      prev.filter(
        (s) =>
          s.tempId !== id &&
          String(s.id) !== String(id) &&
          String(s.publicId) !== String(id)
      )
    )
  }

  function replaceShelter(id: string | number, updated: UIShelter) {
    setShelters((prev) =>
      prev.map((s) =>
        s.tempId === id ||
        String(s.id) === String(id) ||
        String(s.publicId) === String(id)
          ? updated
          : s
      )
    )
  }

  useEffect(() => {
    if (!initialShelters || initialShelters.length === 0) refreshShelters()
  }, [initialShelters, refreshShelters])

  return (
    <SheltersContext.Provider
      value={{
        shelters,
        refreshShelters,
        addShelter,
        removeShelter,
        replaceShelter,
        postNewShelter,
      }}
    >
      {children}
    </SheltersContext.Provider>
  )
}

export function useShelters() {
  const context = useContext(SheltersContext)
  if (!context)
    throw new Error("useShelters must be used within SheltersProvider")
  return context
}
