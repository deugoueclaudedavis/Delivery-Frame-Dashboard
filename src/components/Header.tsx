import { Theme, Page } from "../types";
import { ThemeTokens } from "../theme";
import { useClock } from "../hooks/useClock";

const PAGE_TITLES: Record<Page, string> = {
  dashboard:    "Tableau de bord",
  report:       "Rapport des ventes",
  products:     "Produits",
  consumers:    "Consommateurs",
  transactions: "Transactions",
  invoices:     "Factures",
  settings:     "Paramètres",
  feedback:     "Avis clients",
  help:         "Aide & Support",
};

export function Header({
  t,
  theme,
  page,
  onToggleTheme,
}: {
  t: ThemeTokens;
  theme: Theme;
  page: Page;
  onToggleTheme: () => void;
}) {
  const { dateFormatted, timeStr } = useClock();

  return (
    <header
      style={{
        height: "64px",
        background: t.sidebar,
        borderBottom: `1px solid ${t.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px",
        flexShrink: 0,
        transition: "background 0.3s",
      }}
    >
      {/* Left: page title + datetime */}
      <div>
        <h1
          style={{
            fontSize: "1.15rem",
            fontWeight: 800,
            color: t.text,
            margin: 0,
          }}
        >
          {PAGE_TITLES[page]}
        </h1>
        <p style={{ fontSize: "0.73rem", color: t.textMuted, margin: 0 }}>
          {dateFormatted} — {timeStr}
        </p>
      </div>

      {/* Right: search, bell, theme toggle, avatar */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {/* Search */}
        <div style={{ position: "relative" }}>
          <input
            placeholder="Rechercher..."
            style={{
              padding: "8px 12px 8px 34px",
              border: `1.5px solid ${t.border}`,
              borderRadius: "10px",
              fontSize: "0.82rem",
              background: t.input,
              color: t.text,
              outline: "none",
              fontFamily: "inherit",
              width: "180px",
            }}
          />
          <span
            style={{
              position: "absolute",
              left: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              color: t.textMuted,
              fontSize: "0.85rem",
            }}
          >
            🔍
          </span>
        </div>

        {/* Bell */}
        <IconBtn t={t}>🔔</IconBtn>

        {/* Theme toggle */}
        <IconBtn t={t} onClick={onToggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </IconBtn>

        {/* Avatar */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${t.accent}, #818cf8)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 800,
              fontSize: "0.85rem",
            }}
          >
            A
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "0.82rem", fontWeight: 700, color: t.text }}>
              Admin
            </p>
            <p style={{ margin: 0, fontSize: "0.7rem", color: t.textMuted }}>
              Admin store
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

function IconBtn({
  t,
  children,
  onClick,
}: {
  t: ThemeTokens;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "36px",
        height: "36px",
        borderRadius: "10px",
        border: `1.5px solid ${t.border}`,
        background: t.card,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1rem",
        transition: "all 0.2s",
      }}
    >
      {children}
    </button>
  );
}
