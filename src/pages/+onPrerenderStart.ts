import type { PageContextServer } from "vike/types"

import { AVAILABLE_LOCALE_IDS, DEFAULT_LOCALE_ID } from "@/i18n"

// unmodified from vike i18n docs

/**
 * https://vike.dev/i18n#pre-rendering
 */
export const onPrerenderStart = (prerenderContext: {
  pageContexts: PageContextServer[]
}) => {
  const pageContexts: PageContextServer[] = []

  for (const pageContext of prerenderContext.pageContexts) {
    // Duplicate pageContext for each locale
    for (const localeId of AVAILABLE_LOCALE_IDS) {
      const localizedPageContext = {
        ...pageContext,
        urlOriginal:
          localeId === DEFAULT_LOCALE_ID
            ? pageContext.urlOriginal
            : `/${localeId}${pageContext.urlOriginal}`,
      }

      pageContexts.push({
        ...localizedPageContext,
        localeId,
      })
    }
  }

  return {
    prerenderContext: { pageContexts },
  }
}
