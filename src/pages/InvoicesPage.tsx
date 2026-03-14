import { ThemeTokens } from "../theme";
import { StatCard, SectionTitle, Card, StatusBadge, PrimaryButton } from "../components/ui";

const INVOICE_STATUSES = ["Payée","En attente","En retard","Payée","En attente","Payée"] as const;
type InvStatus = "Payée" | "En attente" | "En retard";

const STATUS_COLORS: Record<InvStatus, string> = {
  "Payée":      "#10B981",
  "En attente": "#F59E0B",
  "En retard":  "#EF4444",
};

const INVOICES = Array(6).fill(null).map((_, i) => ({
  id:     `#INV-${2024001 + i}`,
  client: ["Boutique Alpha","Mode Express","TechShop","GameZone","LuxuryBag","EcoMob"][i],
  status: INVOICE_STATUSES[i] as InvStatus,
}));

export function InvoicesPage({ t }: { t: ThemeTokens }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard t={t} title="Total facturé" value="0,00 €" sub="Toutes factures" accent />
        <StatCard t={t} title="Payées"        value="0,00 €" sub="Montant reçu"   badge={{ label: "0%", up: true  }} />
        <StatCard t={t} title="En attente"    value="0,00 €" sub="À recevoir" />
        <StatCard t={t} title="En retard"     value="0,00 €" sub="Impayées"       badge={{ label: "0%", up: false }} />
      </div>

      {/* Table */}
      <Card t={t}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <SectionTitle t={t} title="Factures" sub="Gestion de la facturation" />
          <div style={{ display: "flex", gap: "8px" }}>
            <button style={{ padding: "8px 16px", background: t.accentSoft, color: t.accent, border: "none", borderRadius: "8px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
              Filtrer
            </button>
            <PrimaryButton t={t}>+ Nouvelle facture</PrimaryButton>
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${t.border}` }}>
                {["Facture","Client","Émission","Échéance","Montant","Statut","Actions"].map((h) => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: t.textMuted, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv, i) => (
                <tr
                  key={i}
                  style={{ borderBottom: `1px solid ${t.border}`, transition: "background 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = t.accentSoft)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.accent, fontWeight: 700 }}>{inv.id}</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.text,   fontWeight: 600 }}>{inv.client}</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.textMuted }}>—</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.textMuted }}>—</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", fontWeight: 700, color: t.text }}>0,00 €</td>
                  <td style={{ padding: "12px" }}>
                    <StatusBadge label={inv.status} color={STATUS_COLORS[inv.status]} />
                  </td>
                  <td style={{ padding: "12px" }}>
                    <button style={{ padding: "5px 10px", background: t.border, border: "none", borderRadius: "6px", fontSize: "0.75rem", color: t.textSub, cursor: "pointer", fontFamily: "inherit" }}>
                      Voir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
