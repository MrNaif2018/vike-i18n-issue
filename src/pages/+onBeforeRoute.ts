import { modifyUrl } from "vike/modifyUrl"
import type { PageContext, Url } from "vike/types"

import { DEFAULT_LOCALE_ID, extractRouteLocaleId } from "@/i18n"

// unmodified from vike i18n docs

const extractLocale = ({ href, pathname }: Url) => {
  const routeLocaleId = extractRouteLocaleId(pathname)

  const urlWithoutLocale =
    routeLocaleId === null
      ? href
      : modifyUrl(href, {
          pathname: `/${pathname.split("/").slice(2).join("/")}`,
        })

  return { localeId: routeLocaleId ?? DEFAULT_LOCALE_ID, urlWithoutLocale }
}

export function onBeforeRoute(pageContext: PageContext){
  const { localeId, urlWithoutLocale } = extractLocale(pageContext.urlParsed)

  return {
    pageContext: {
      localeId,

      //* Vike's router will use pageContext.urlLogical instead of pageContext.urlOriginal
      //* and the locale will not be present in pageContext.urlParsed
      urlLogical: urlWithoutLocale,
    },
  }
}
