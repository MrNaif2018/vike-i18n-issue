import type { SupportedLocaleId } from "./types"

export const DEFAULT_LOCALE_ID: SupportedLocaleId = "en"

export const LOCALE_DISPLAY_NAME_MAP: Record<SupportedLocaleId, string> = {
  de: "Deutsch",
  en: "English",
  es: "Español",
  fr: "Français",
}


export const AVAILABLE_LOCALE_MODULES = import.meta.glob(
  "./locales/*.po",
)

export const AVAILABLE_LOCALE_IDS = Object.keys(AVAILABLE_LOCALE_MODULES)
  .map((path) => {
    const match = /\/([^/]+)\.po$/.exec(path)

    return match ? match[1] : undefined
  })
  .filter(Boolean) as SupportedLocaleId[]
