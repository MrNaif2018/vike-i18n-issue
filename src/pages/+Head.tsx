// https://vike.dev/Head

import logoUrl from "@/assets/logo.svg";
import { usePageContext } from "vike-react/usePageContext"

export default function HeadDefault() {
  const { metadata } = usePageContext();
  return <>
    <meta name="description" content={metadata.description} />
    <link rel="icon" href={logoUrl} />
  </>
}
