import { useCallback, useEffect, useMemo, useState } from "react"
import { usePageContext } from "vike-react/usePageContext"

import { activateLocale, activateLocaleMessages } from "./effects"

/**
 * Configures localization application-wide.
 *
 * **Must be called exactly once in the app's root component!**
 */
export const useAppLocale = () => {
  const { localeId: pageLocaleId, messages } = usePageContext()

  const [isInitialized, setIsInitialized] = useState(false)

  const onActivationSuccess = useCallback(() => {
    if (!isInitialized) {
      setIsInitialized(true)
    }
  }, [isInitialized])

  // uncomment this to see my current hack being used
  // it works, but it is causing a state change inside a React component outside useEffect
  // but without it, empty root is being rendered in pre-render

  // const isPrerenderedLocale = useMemo(
  //   () => typeof messages === "object",
  //   [messages],
  // )

  // if (isPrerenderedLocale) {
  //   activateLocaleMessages(pageLocaleId, messages)
  // }

  useEffect(() => {
    activateLocale(pageLocaleId, onActivationSuccess)
  }, [onActivationSuccess, pageLocaleId])

  return {
    isInitialized,
  }
}
