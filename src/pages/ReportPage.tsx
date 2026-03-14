import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, RadialBarChart, RadialBar,
} from "recharts";
import { ThemeTokens } from "../theme";
import { emptyMonthly, emptyRadial, emptyGrowth } from "../theme/chartData";
import { StatCard, SectionTitle, Card, FilterTabs, tooltipStyle } from "../components/ui";

export function ReportPage({ t }: { t: ThemeTokens }) {
  const [periodIdx, setPeriodIdx] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard t={t} title="Total Ventes"    value="0,00 €" sub="vs mois dernier" badge={{ label: "0%", up: true  }} accent />
        <StatCard t={t} title="Total Commandes" value="0"      sub="vs mois dernier" badge={{ label: "0%", up: true  }} />
        <StatCard t={t} title="Visiteurs"       value="0"      sub="vs mois dernier" badge={{ label: "0%", up: false }} />
        <StatCard t={t} title="Produits vendus" value="0"      sub="vs mois dernier" badge={{ label: "0%", up: true  }} />
      </div>

      {/* Main charts */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}>
        <Card t={t}>
          <SectionTitle t={t} title="Habitudes clients" sub="Suivi des habitudes d'achat" />
          <FilterTabs
            t={t}
            options={["Cette année", "Ce mois", "Cette semaine"]}
            active={periodIdx}
            onChange={setPeriodIdx}
          />
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={emptyMonthly}>
              <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle(t)} />
              <Bar dataKey="sales"  name="Produits vus" fill={t.chartBar}  radius={[6,6,0,0]} />
              <Bar dataKey="orders" name="Ventes"        fill={t.chartBar2} radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t}>
          <SectionTitle t={t} title="Statistiques produits" sub="Suivi des ventes" />
          <div style={{ textAlign: "center", marginBottom: "16px" }}>
            <p style={{ fontSize: "2rem", fontWeight: 800, color: t.text, margin: 0 }}>0</p>
            <p style={{ fontSize: "0.78rem", color: t.textMuted, margin: "2px 0 0" }}>Ventes produits</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <RadialBarChart innerRadius="30%" outerRadius="90%" data={emptyRadial} startAngle={90} endAngle={-270}>
              <RadialBar dataKey="value" cornerRadius={6} />
              <Tooltip contentStyle={tooltipStyle(t)} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
            {emptyRadial.map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: r.fill }} />
                  <span style={{ fontSize: "0.8rem", color: t.textSub }}>{r.name}</span>
                </div>
                <span style={{ fontSize: "0.8rem", fontWeight: 700, color: t.text }}>0</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Customer growth */}
      <Card t={t}>
        <SectionTitle t={t} title="Croissance clients" sub="Suivi par localisation" />
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={emptyGrowth}>
            <defs>
              <linearGradient id="report-rg1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={t.accent} stopOpacity={0.25} />
                <stop offset="95%" stopColor={t.accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle(t)} />
            <Area type="monotone" dataKey="new" name="Nouveaux" stroke={t.accent} fill="url(#report-rg1)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
