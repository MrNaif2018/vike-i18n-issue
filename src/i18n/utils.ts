import { SupportedLocaleId } from "./types"
import { AVAILABLE_LOCALE_IDS } from "./constants"

export const extractRouteLocaleId = (
  pathname: string,
): SupportedLocaleId | null => {
  const leadingSegment = pathname.split("/").slice(1)[0]

  return AVAILABLE_LOCALE_IDS.includes(leadingSegment as SupportedLocaleId)
    ? (leadingSegment as SupportedLocaleId)
    : null
}
