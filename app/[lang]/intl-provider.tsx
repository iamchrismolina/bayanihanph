"use client"

import { type Dictionary } from "@/app/[lang]/dictionaries"
import { createContext, useContext, useEffect, useState } from "react"

type IntlContext = {
  t?: Dictionary
}

const IntlContext = createContext<IntlContext | undefined>(undefined)

interface IntlProviderProps {
  dict: Dictionary
  children: React.ReactNode
}

export default function IntlProvider({ dict, children }: IntlProviderProps) {
  const [t, setT] = useState<Dictionary | undefined>()

  useEffect(() => {
    setT(dict)
  }, [dict])

  return <IntlContext.Provider value={{ t }}>{children}</IntlContext.Provider>
}

export function useIntl() {
  const context = useContext(IntlContext)

  if (!context) {
    throw new Error("useIntl must be used within IntlProvider")
  }

  return context
}
