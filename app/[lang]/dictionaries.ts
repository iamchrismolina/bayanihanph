import "server-only"
import type en from "./dictionaries/en.json"

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  cebuano: () =>
    import("./dictionaries/cebuano.json").then((module) => module.default),
  tagalog: () =>
    import("./dictionaries/tagalog.json").then((module) => module.default),
}

const locales = ["en", "cebuano", "tagalog"]

type Locale = "en" | "cebuano" | "tagalog"

export const getDictionary = async (locale: Locale) => {
  return locale === "en"
    ? dictionaries.en()
    : locale === "cebuano"
    ? dictionaries.cebuano()
    : locale === "tagalog"
    ? dictionaries.tagalog()
    : dictionaries.en()
}

type Dictionary = typeof en

export { locales, type Dictionary, type Locale }
