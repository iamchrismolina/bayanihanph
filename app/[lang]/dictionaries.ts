import "server-only"
import type en from "./dictionaries/en.json"

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  cebuano: () =>
    import("./dictionaries/cebuano.json").then((module) => module.default),
  tagalog: () =>
    import("./dictionaries/tagalog.json").then((module) => module.default),
}

const locales = ["en-US", "ceb-PH", "fil-PH"]

type Locale = "en-US" | "ceb-PH" | "fil-PH"

export const getDictionary = async (locale: Locale) => {
  return locale === "en-US"
    ? dictionaries.en()
    : locale === "ceb-PH"
    ? dictionaries.cebuano()
    : locale === "fil-PH"
    ? dictionaries.tagalog()
    : dictionaries.cebuano()
}

type Dictionary = typeof en

export { locales, type Dictionary, type Locale }
