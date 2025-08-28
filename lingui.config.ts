import type { LinguiConfig } from "@lingui/conf"


const config: LinguiConfig = {
  sourceLocale: "en",
  locales: ["de", "en", "es", "fr"],
  catalogs: [
    {
      path: "<rootDir>/src/i18n/locales/{locale}",
      include: ["src"],
      exclude: ["src/**/*.d.ts"],
    },
  ],
}

export default config
