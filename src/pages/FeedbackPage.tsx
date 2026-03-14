import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { ThemeTokens } from "../theme";
import { emptyMonthly } from "../theme/chartData";
import { StatCard, SectionTitle, Card, tooltipStyle } from "../components/ui";

const REVIEWS = [
  { name: "Alice M.",  product: "Smartphone" },
  { name: "Bouba K.", product: "T-shirt" },
  { name: "Sophie L.", product: "Bureau" },
  { name: "Marc D.",  product: "Console" },
  { name: "Fatou N.", product: "Sac" },
];

export function FeedbackPage({ t }: { t: ThemeTokens }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard t={t} title="Note moyenne"  value="0/5"  sub="Sur tous les avis"  accent />
        <StatCard t={t} title="Total avis"    value="0"    sub="Reçus ce mois"       badge={{ label: "0%", up: true  }} />
        <StatCard t={t} title="Avis positifs" value="0%"   sub="Note ≥ 4/5" />
        <StatCard t={t} title="À traiter"     value="0"    sub="Sans réponse"        badge={{ label: "0%", up: false }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}>
        {/* Review list */}
        <Card t={t}>
          <SectionTitle t={t} title="Derniers avis clients" sub="Retours sur les produits" />
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {REVIEWS.map((r, i) => (
              <div
                key={i}
                style={{ padding: "14px", border: `1px solid ${t.border}`, borderRadius: "12px" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <div
                      style={{
                        width: "32px", height: "32px", borderRadius: "50%",
                        background: t.accentSoft, display: "flex", alignItems: "center",
                        justifyContent: "center", fontSize: "0.8rem", fontWeight: 700, color: t.accent,
                      }}
                    >
                      {r.name[0]}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: "0.85rem", color: t.text }}>{r.name}</p>
                      <p style={{ margin: 0, fontSize: "0.72rem", color: t.textMuted }}>{r.product}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "2px" }}>
                    {Array(5).fill(null).map((_, s) => (
                      <span key={s} style={{ color: t.warning, fontSize: "0.9rem" }}>☆</span>
                    ))}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: "0.8rem", color: t.textMuted, fontStyle: "italic" }}>
                  "Aucun commentaire pour le moment."
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Rating distribution + trend */}
        <Card t={t}>
          <SectionTitle t={t} title="Distribution des notes" sub="Répartition des étoiles" />
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <span style={{ fontSize: "0.8rem", color: t.textSub, width: "12px" }}>{star}</span>
              <span style={{ color: t.warning, fontSize: "0.85rem" }}>★</span>
              <div style={{ flex: 1, height: "6px", background: t.border, borderRadius: "3px" }}>
                <div style={{ height: "100%", width: "0%", background: t.warning, borderRadius: "3px" }} />
              </div>
              <span style={{ fontSize: "0.78rem", color: t.textMuted, width: "20px" }}>0</span>
            </div>
          ))}

          <div style={{ marginTop: "20px" }}>
            <SectionTitle t={t} title="Satisfaction" sub="Évolution mensuelle" />
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={emptyMonthly}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} />
                <YAxis hide domain={[0, 5]} />
                <Tooltip contentStyle={tooltipStyle(t)} />
                <Line type="monotone" dataKey="orders" name="Note" stroke={t.warning} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
