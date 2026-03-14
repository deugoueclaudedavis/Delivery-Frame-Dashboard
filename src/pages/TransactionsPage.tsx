import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { ThemeTokens } from "../theme";
import { emptyMonthly, emptyPie } from "../theme/chartData";
import { StatCard, SectionTitle, Card, StatusBadge, PrimaryButton, tooltipStyle } from "../components/ui";

const STATUSES = ["En attente", "Complété", "Remboursé", "Échoué"] as const;
type TxStatus = typeof STATUSES[number];

const STATUS_COLORS: Record<TxStatus, string> = {
  "En attente": "#F59E0B",
  "Complété":   "#10B981",
  "Remboursé":  "#3B5BDB",
  "Échoué":     "#EF4444",
};

const TRANSACTIONS = Array(8).fill(null).map((_, i) => ({
  id:     `#TXN-${String(i + 1).padStart(4, "0")}`,
  client: ["Client A","Client B","Client C","Client D","Client E","Client F","Client G","Client H"][i],
  method: ["Carte bancaire","Mobile Money","Virement","PayPal"][i % 4],
  status: STATUSES[i % 4],
}));

export function TransactionsPage({ t }: { t: ThemeTokens }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard t={t} title="Volume total"    value="0,00 €" sub="Toutes transactions"  accent />
        <StatCard t={t} title="Transactions"    value="0"      sub="Ce mois-ci"            badge={{ label: "0%", up: true  }} />
        <StatCard t={t} title="Remboursements"  value="0,00 €" sub="Montant remboursé"     badge={{ label: "0%", up: false }} />
        <StatCard t={t} title="Panier moyen"    value="0,00 €" sub="Par transaction"       badge={{ label: "0%", up: true  }} />
      </div>

      {/* Table */}
      <Card t={t}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <SectionTitle t={t} title="Historique des transactions" sub="Dernières opérations" />
          <button style={{ padding: "8px 16px", background: t.accentSoft, color: t.accent, border: "none", borderRadius: "8px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
            Exporter CSV
          </button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${t.border}` }}>
                {["ID","Client","Date","Méthode","Montant","Statut"].map((h) => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: "0.75rem", fontWeight: 700, color: t.textMuted, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TRANSACTIONS.map((tx, i) => (
                <tr
                  key={i}
                  style={{ borderBottom: `1px solid ${t.border}`, transition: "background 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = t.accentSoft)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.accent, fontWeight: 700 }}>{tx.id}</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.text,   fontWeight: 600 }}>{tx.client}</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.textMuted }}>—</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", color: t.textSub  }}>{tx.method}</td>
                  <td style={{ padding: "12px", fontSize: "0.82rem", fontWeight: 700, color: t.text }}>0,00 €</td>
                  <td style={{ padding: "12px" }}>
                    <StatusBadge label={tx.status} color={STATUS_COLORS[tx.status]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <Card t={t}>
          <SectionTitle t={t} title="Méthodes de paiement" sub="Répartition" />
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={emptyPie} cx="50%" cy="50%" outerRadius={70} dataKey="value">
                {emptyPie.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle(t)} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t}>
          <SectionTitle t={t} title="Volume mensuel" sub="Évolution des transactions" />
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={emptyMonthly}>
              <defs>
                <linearGradient id="tx-vol" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={t.accent} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={t.accent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle(t)} />
              <Area type="monotone" dataKey="sales" name="Volume" stroke={t.accent} fill="url(#tx-vol)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
