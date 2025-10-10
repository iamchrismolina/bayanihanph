import { AuthButton } from "@/components/auth-button"
import { EnvVarWarning } from "@/components/env-var-warning"
import LanguageSwitcher from "@/components/language-switcher"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { hasEnvVars } from "@/lib/utils"
import { Menu } from "lucide-react"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="relative h-screen flex flex-col items-center">
      <nav className="fixed right-0 md:hover:bg-white/40 max-w-fit z-[500] w-full flex justify-end h-16">
        <div className="flex items-center justify-center max-h-8 m-4 px-2 md:hidden bg-white rounded-md">
          <Popover>
            <PopoverTrigger className="md:hidden text-black cursor-pointer shadow-sm">
              <Menu />
            </PopoverTrigger>
            <PopoverContent className="md:hidden z-[500] max-w-48 border-none p-0 mr-4">
              <div className="flex flex-col items-center gap-2 shadow-sm text-black p-4 w-full rounded-md bg-white">
                <AuthButton />
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className="hidden sm:hidden md:flex w-full max-w-min justify-end items-center text-black py-3 px-8 text-sm gap-2">
          {!hasEnvVars ? <EnvVarWarning /> : <AuthButton />}{" "}
          <LanguageSwitcher locales={["en-US", "ceb-PH", "fil-PH"]} />
        </div>
      </nav>

      <div className="w-full h-screen">{children}</div>
    </main>
  )
}
