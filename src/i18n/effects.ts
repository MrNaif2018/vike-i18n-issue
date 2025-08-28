import { i18n } from "@lingui/core"

import { type SupportedLocaleId } from "@/i18n"

import { AVAILABLE_LOCALE_MODULES } from "./constants"

export const activateLocale = async (
  localeId: SupportedLocaleId,
  onSuccess?: VoidFunction,
) => {
  if (i18n.locale !== localeId) {
    await AVAILABLE_LOCALE_MODULES[`./locales/${localeId}.po`]()
      .then((module) => {
        activateLocaleMessages(
          localeId,
          (module as { messages: Record<string, string> }).messages,
        )
        onSuccess?.()
        console.info(`Loaded locale "${localeId}"`)
      })
      .catch((err) => {
        console.error(err)
      })
  }
}

export const activateLocaleMessages = (
  localeId: SupportedLocaleId,
  messages: Record<string, string>,
) => {
  if (i18n.locale !== localeId) {
    i18n.loadAndActivate({
      locale: localeId,
      messages,
    })
  }
}
