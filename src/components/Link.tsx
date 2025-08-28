import { usePageContext } from "vike-react/usePageContext";
import { DEFAULT_LOCALE_ID } from "../i18n";

export function Link({ href, children }: { href: string; children: string }) {
  const { localeId } = usePageContext()
  if (localeId !== DEFAULT_LOCALE_ID) {
    href = '/' + localeId + href
  }
  return <a href={href}>{children}</a>
}
