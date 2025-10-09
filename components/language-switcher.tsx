"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

interface LanguageSwitcherProps {
  locales: string[]
}

export default function LanguageSwitcher({ locales }: LanguageSwitcherProps) {
  const pathname = usePathname()
  const currentLocale = pathname.split("/")[1] || "en"
  const [newLocale, setNewLocale] = useState(currentLocale)

  // Map of supported languages
  const languages: Record<string, { language: string; icon: string }> = {
    en: { language: "English", icon: "us-flag.svg" },
    cebuano: { language: "Cebuano", icon: "ph-flag.svg" },
    tagalog: { language: "Filipino", icon: "ph-flag.svg" },
  }

  // Replace locale in path while preserving the rest of the URL
  const getHrefForLocale = (locale: string) => {
    const segments = pathname.split("/")
    segments[1] = locale // replace locale segment
    return segments.join("/") || "/"
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={`${
            pathname.includes("/shelters")
              ? "bg-white border-none px-2"
              : "bg-transparent border-b border-gray-200 p-0"
          } hover:bg-gray-50 focus-visible:ring-0 w-28 hover:text-black text-black shadow-none`}
        >
          <Image
            className="!bg-white max-w-min"
            src={`/${languages[currentLocale]?.icon || "us-flag.svg"}`}
            alt={languages[currentLocale]?.language || "English"}
            width={24}
            height={24}
          />
          {languages[currentLocale].language}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56 z-[500] bg-white max-w-fit shadow-lg">
        <DropdownMenuRadioGroup value={newLocale} onValueChange={setNewLocale}>
          {locales.map((locale) => {
            const lang = languages[locale]
            if (!lang) return null

            return (
              <DropdownMenuItem
                key={locale}
                asChild
                className="hover:bg-gray-50 text-black flex gap-2 cursor-pointer"
              >
                <Link
                  href={getHrefForLocale(locale)}
                  className="flex gap-2 w-full w-m-min"
                >
                  <Image
                    src={`/${lang.icon}`}
                    alt={lang.language}
                    width={24}
                    height={24}
                  />
                  {lang.language}
                </Link>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
