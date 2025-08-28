import "./style.css";
import { Link } from "@/components/Link";
import { useAppLocale } from "@/i18n";
import { i18n } from "@lingui/core"
import { I18nProvider } from "@lingui/react"
import { Header } from "@/components/Header";



export default function LayoutDefault({ children }: { children: React.ReactNode }) {
  const {isInitialized} = useAppLocale();
  return (
    <I18nProvider i18n={i18n}>
      <div
        style={{
          display: "flex",
          maxWidth: 900,
          margin: "auto",
        }}
      >
        <Header/>
        <Content>{children}</Content>
      </div>
    </I18nProvider>
  );
}

function Content({ children }: { children: React.ReactNode }) {
  return (
    <div id="page-container">
      <div
        id="page-content"
        style={{
          padding: 20,
          paddingBottom: 50,
          minHeight: "100vh",
        }}
      >
        {children}
      </div>
    </div>
  );
}
