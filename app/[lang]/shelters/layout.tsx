import { AuthButton } from "@/components/auth-button"
import { EnvVarWarning } from "@/components/env-var-warning"
import LanguageSwitcher from "@/components/language-switcher"
import { hasEnvVars } from "@/lib/utils"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="relative h-screen flex flex-col items-center">
      <nav className="fixed right-0 hover:bg-white/40 max-w-fit z-[500] w-full flex justify-end h-16">
        <div className="w-full max-w-min flex justify-end items-center text-black py-3 px-8 text-sm gap-2">
          {!hasEnvVars ? <EnvVarWarning /> : <AuthButton />}{" "}
          <LanguageSwitcher locales={["en-US", "ceb-PH", "fil-PH"]} />
        </div>
      </nav>

      <div className="w-full h-screen">{children}</div>
    </main>
  )
}
