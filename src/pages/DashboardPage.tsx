import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell,
} from "recharts";
import { ThemeTokens } from "../theme";
import { emptyMonthly, emptyWeekly, emptyPie, emptyGrowth } from "../theme/chartData";
import { StatCard, SectionTitle, Card, tooltipStyle } from "../components/ui";

export function DashboardPage({ t }: { t: ThemeTokens }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard t={t} title="Chiffre d'affaires" value="0,00 €"  sub="vs mois dernier" badge={{ label: "0%", up: true }}  accent />
        <StatCard t={t} title="Commandes"          value="0"        sub="vs mois dernier" badge={{ label: "0%", up: true }} />
        <StatCard t={t} title="Visiteurs app"      value="0"        sub="vs mois dernier" badge={{ label: "0%", up: false }} />
        <StatCard t={t} title="Produits vendus"    value="0"        sub="vs mois dernier" badge={{ label: "0%", up: true }} />
      </div>

      {/* Charts row 1 */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}>
        <Card t={t}>
          <SectionTitle t={t} title="Ventes & Commandes" sub="Évolution sur l'année" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={emptyMonthly} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle(t)} />
              <Bar dataKey="sales"  name="Ventes"    fill={t.chartBar}  radius={[6,6,0,0]} />
              <Bar dataKey="orders" name="Commandes" fill={t.chartBar2} radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t}>
          <SectionTitle t={t} title="Catégories" sub="Répartition des ventes" />
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={emptyPie} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" startAngle={90} endAngle={-270}>
                {emptyPie.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle(t)} />
            </PieChart>
          </ResponsiveContainer>
          <p style={{ textAlign: "center", color: t.textMuted, fontSize: "0.78rem", margin: "8px 0 0" }}>
            Aucune donnée disponible
          </p>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <Card t={t}>
          <SectionTitle t={t} title="Croissance clients" sub="Nouveaux vs récurrents" />
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={emptyGrowth}>
              <defs>
                <linearGradient id="dash-cg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={t.accent}  stopOpacity={0.3} />
                  <stop offset="95%" stopColor={t.accent}  stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle(t)} />
              <Area type="monotone" dataKey="new"       name="Nouveaux"   stroke={t.accent}   fill="url(#dash-cg1)" strokeWidth={2} />
              <Area type="monotone" dataKey="returning" name="Récurrents" stroke={t.success}  fill="none"           strokeWidth={2} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t}>
          <SectionTitle t={t} title="Activité hebdo" sub="Commandes cette semaine" />
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={emptyWeekly}>
              <CartesianGrid strokeDasharray="3 3" stroke={t.border} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle(t)} />
              <Bar dataKey="value" name="Commandes" fill={t.chartBar} radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
