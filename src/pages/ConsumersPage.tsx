import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line,
} from "recharts";
import { ThemeTokens } from "../theme";
import { emptyMonthly, emptyGrowth } from "../theme/chartData";
import { StatCard, SectionTitle, Card, tooltipStyle } from "../components/ui";

const COUNTRIES = [
  { name: "France",        flag: "🇫🇷" },
  { name: "Cameroun",      flag: "🇨🇲" },
  { name: "Côte d'Ivoire", flag: "🇨🇮" },
  { name: "Sénégal",       flag: "🇸🇳" },
  { name: "Belgique",      flag: "🇧🇪" },
];

export function ConsumersPage({ t }: { t: ThemeTokens }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard t={t} title="Total clients"    value="0"  sub="Inscrits sur l'app"  accent />
        <StatCard t={t} title="Actifs ce mois"   value="0"  sub="Ont commandé"        badge={{ label: "0%", up: true }} />
        <StatCard t={t} title="Nouveaux clients" value="0"  sub="Ce mois-ci"          badge={{ label: "0%", up: true }} />
        <StatCard t={t} title="Taux de rétention" value="0%" sub="Clients récurrents" />
      </div>

      {/* Growth + countries */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}>
        <Card t={t}>
          <SectionTitle t={t} title="Évolution de la base clients" sub="Croissance mensuelle" />
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={emptyGrowth}>
              <defs>
                <linearGradient id="cons-cg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={t.accent}  stopOpacity={0.3} />
                  <stop offset="95%" stopColor={t.accent}  stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cons-cg2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={t.success} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={t.success} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle(t)} />
              <Area type="monotone" dataKey="new"       name="Nouveaux"   stroke={t.accent}  fill="url(#cons-cg1)" strokeWidth={2} />
              <Area type="monotone" dataKey="returning" name="Récurrents" stroke={t.success} fill="url(#cons-cg2)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t}>
          <SectionTitle t={t} title="Clients par pays" sub="Top localisations" />
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
            {COUNTRIES.map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "1.2rem" }}>{c.flag}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ fontSize: "0.8rem", fontWeight: 600, color: t.text }}>{c.name}</span>
                    <span style={{ fontSize: "0.78rem", color: t.textMuted }}>0</span>
                  </div>
                  <div style={{ height: "4px", background: t.border, borderRadius: "2px" }}>
                    <div style={{ height: "100%", width: "0%", background: t.accent, borderRadius: "2px" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Behaviour */}
      <Card t={t}>
        <SectionTitle t={t} title="Comportement d'achat" sub="Fréquence et valeur des commandes" />
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={emptyMonthly}>
            <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle(t)} />
            <Line type="monotone" dataKey="orders"   name="Commandes" stroke={t.accent}  strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="visitors" name="Visiteurs" stroke={t.success} strokeWidth={2.5} dot={false} strokeDasharray="5 3" />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
