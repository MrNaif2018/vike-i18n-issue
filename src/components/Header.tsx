import logoUrl from "@/assets/logo.svg";
import { Link } from "@/components/Link";
import { useLingui, Trans } from "@lingui/react/macro"

function Sidebar({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="sidebar"
      style={{
        padding: 20,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        lineHeight: "1.8em",
        borderRight: "2px solid #eee",
      }}
    >
      {children}
    </div>
  );
}

function Logo() {
  return (
    <div
      style={{
        marginTop: 20,
        marginBottom: 10,
      }}
    >
      <a href="/">
        <img src={logoUrl} height={64} width={64} alt="logo" />
      </a>
    </div>
  );
}

export const Header = () => {
  const {t} = useLingui();
  return (
    <Sidebar>
        <Logo />
        <Link href="/">{t`Welcome`}</Link>
        <Link href="/todo">{t`Todo`}</Link>
        <Link href="/star-wars">{t`Data Fetching`}</Link>
    </Sidebar>
  );
};
