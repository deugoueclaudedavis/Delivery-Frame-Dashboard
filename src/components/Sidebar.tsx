import { Page, NavGroup } from "../types";
import { ThemeTokens } from "../theme";

const NAV_GROUPS: NavGroup[] = [
  {
    label: "MENU",
    items: [
      { id: "dashboard", label: "Dashboard",       icon: "⊞" },
      { id: "report",    label: "Rapport",          icon: "📊" },
      { id: "products",  label: "Produits",         icon: "🛍️" },
      { id: "consumers", label: "Consommateurs",    icon: "👥" },
    ],
  },
  {
    label: "FINANCIER",
    items: [
      { id: "transactions", label: "Transactions", icon: "💳" },
      { id: "invoices",     label: "Factures",     icon: "🧾" },
    ],
  },
  {
    label: "OUTILS",
    items: [
      { id: "settings", label: "Paramètres",   icon: "⚙️" },
      { id: "feedback", label: "Avis clients", icon: "⭐" },
      { id: "help",     label: "Aide",         icon: "❓" },
    ],
  },
];

export function Sidebar({
  t,
  page,
  onNavigate,
}: {
  t: ThemeTokens;
  page: Page;
  onNavigate: (p: Page) => void;
}) {
  return (
    <aside
      style={{
        width: "220px",
        flexShrink: 0,
        background: t.sidebar,
        display: "flex",
        flexDirection: "column",
        borderRight: `1px solid ${t.border}`,
        overflowY: "auto",
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "22px 20px 16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "10px",
            background: t.accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <span style={{ fontWeight: 800, fontSize: "1.05rem", color: t.text }}>
          ShopDash
        </span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "0 12px" }}>
        {NAV_GROUPS.map((group) => (
          <div key={group.label} style={{ marginBottom: "8px" }}>
            <p
              style={{
                fontSize: "0.65rem",
                fontWeight: 700,
                color: t.textMuted,
                letterSpacing: "0.08em",
                padding: "10px 8px 4px",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              {group.label}
            </p>
            {group.items.map((item) => {
              const isActive = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: "10px",
                    border: "none",
                    background: isActive ? t.navActive : "transparent",
                    color: isActive ? t.navActiveText : t.textSub,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontSize: "0.84rem",
                    fontWeight: isActive ? 700 : 500,
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                    marginBottom: "2px",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive)
                      (e.currentTarget as HTMLButtonElement).style.background =
                        t.navHover;
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive)
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                  }}
                >
                  <span style={{ fontSize: "1rem" }}>{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Upgrade card */}
      <div
        style={{
          margin: "12px",
          borderRadius: "14px",
          background: "linear-gradient(135deg, #1a1a2e, #2d3561)",
          padding: "18px",
          color: "#fff",
        }}
      >
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "8px",
            background: t.accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "10px",
            fontSize: "0.9rem",
          }}
        >
          ⚡
        </div>
        <p style={{ fontWeight: 800, fontSize: "0.88rem", marginBottom: "4px", margin: "0 0 4px" }}>
          Passer à Pro
        </p>
        <p
          style={{
            fontSize: "0.72rem",
            color: "rgba(255,255,255,0.6)",
            marginBottom: "12px",
            lineHeight: 1.4,
            margin: "0 0 12px",
          }}
        >
          Débloquez toutes les fonctionnalités avancées
        </p>
        <button
          style={{
            width: "100%",
            padding: "8px",
            background: t.accent,
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            fontSize: "0.78rem",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Upgrade $30
        </button>
      </div>
    </aside>
  );
}
