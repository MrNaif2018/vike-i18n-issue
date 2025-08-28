import {
  PageContext as VikePageContext,
  PageContextServer as VikePageContextServer,
} from "vike/types"

import type { SupportedLocaleId } from "./i18n"
import type { LayoutMetadata } from "./metadata"

declare global {
  type PageContextOriginal = Omit<
    VikePageContext,
    "localeId" | "metadata" | "messages"
  >

  interface PageContextPayload {
    localeId: SupportedLocaleId
    metadata: LayoutMetadata
    messages: Record<string, string>
  }

  namespace Vike {
    interface PageContext extends VikePageContext, PageContextPayload {}

    interface PageContextServer
      extends VikePageContextServer,
        PageContextPayload {}
  }
}
