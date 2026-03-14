import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { ThemeTokens } from "../theme";
import { emptyRadial, emptyPie } from "../theme/chartData";
import { StatCard, SectionTitle, Card, FilterTabs, PrimaryButton, tooltipStyle } from "../components/ui";

const CATEGORIES = ["Tous", "Électronique", "Mode", "Mobilier", "Jeux", "Beauté"];

const PRODUCTS = [
  { name: "Smartphone Pro",      cat: "Électronique", color: "#3B5BDB" },
  { name: "T-shirt Premium",     cat: "Mode",         color: "#10B981" },
  { name: "Bureau Ergonomique",  cat: "Mobilier",     color: "#F59E0B" },
  { name: "Console Gaming",      cat: "Jeux",         color: "#EF4444" },
  { name: "Sac à main",          cat: "Mode",         color: "#EC4899" },
  { name: "Casque Bluetooth",    cat: "Électronique", color: "#8B5CF6" },
];

export function ProductsPage({ t }: { t: ThemeTokens }) {
  const [catIdx, setCatIdx] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
        <StatCard t={t} title="Total produits"    value="0" sub="Dans le catalogue" />
        <StatCard t={t} title="En stock"          value="0" sub="Unités disponibles" badge={{ label: "0%", up: true  }} accent />
        <StatCard t={t} title="Rupture de stock"  value="0" sub="Produits épuisés"   badge={{ label: "0%", up: false }} />
        <StatCard t={t} title="Meilleures ventes" value="0" sub="Ce mois-ci" />
      </div>

      {/* Product grid */}
      <Card t={t}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <SectionTitle t={t} title="Catalogue produits" sub="Gérez votre inventaire" />
          <PrimaryButton t={t}>+ Ajouter un produit</PrimaryButton>
        </div>

        <FilterTabs t={t} options={CATEGORIES} active={catIdx} onChange={setCatIdx} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {PRODUCTS.map((p, i) => (
            <div
              key={i}
              style={{
                border: `1px solid ${t.border}`,
                borderRadius: "12px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                cursor: "pointer",
                transition: "box-shadow 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = t.shadow)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div
                style={{
                  width: "100%",
                  height: "80px",
                  borderRadius: "8px",
                  background: `${p.color}20`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: p.color, opacity: 0.7 }} />
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 700, color: t.text, fontSize: "0.88rem" }}>{p.name}</p>
                <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: t.textMuted }}>{p.cat}</p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.9rem", fontWeight: 800, color: t.accent }}>0,00 €</span>
                <span style={{ fontSize: "0.75rem", color: t.textMuted }}>Stock: 0</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <Card t={t}>
          <SectionTitle t={t} title="Ventes par catégorie" sub="Distribution des revenus" />
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={emptyPie} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                {emptyPie.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle(t)} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t}>
          <SectionTitle t={t} title="Stock par catégorie" sub="Unités en inventaire" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={emptyRadial} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={t.border} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={tooltipStyle(t)} />
              <Bar dataKey="value" name="Stock" radius={[0,6,6,0]}>
                {emptyRadial.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
