import type { PageContext } from "vike/types"

import {  AVAILABLE_LOCALE_MODULES } from "@/i18n"
import { activateLocaleMessages } from "@/i18n/effects"
import { getHeadMetadata } from "@/metadata"

export const onBeforeRender = async (pageContext: PageContext) => {
  const { localeId } = pageContext

  const localeModule =
    await AVAILABLE_LOCALE_MODULES[`./locales/${localeId}.po`]()

  const { messages: localeMessages } = localeModule as {
    messages: Record<string, string>
  }

  // NOTE: if we activate locales here, then in pre-render we will get a situation that
  // head is being translated in the correct language
  // but the actual page is translated in a different language for some reason?
  // also see activateLocaleMessages in i18n/hooks.ts
  activateLocaleMessages(localeId, localeMessages)

  const metadata = getHeadMetadata()

  return {
    pageContext: {
      metadata,
      messages: localeMessages,
    },
  }
}
