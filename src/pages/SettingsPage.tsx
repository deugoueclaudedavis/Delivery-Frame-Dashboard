import { ThemeTokens } from "../theme";
import { SectionTitle, Card, FormField, PrimaryButton } from "../components/ui";

const PROFILE_FIELDS = [
  { label: "Nom de la boutique",    placeholder: "Ma Boutique" },
  { label: "Email professionnel",   placeholder: "contact@maboutique.com", type: "email" },
  { label: "Téléphone",             placeholder: "+33 6 00 00 00 00" },
  { label: "Adresse",               placeholder: "123 rue du Commerce" },
];

const APP_FIELDS = [
  { label: "Devise",         placeholder: "EUR (€)" },
  { label: "Langue",         placeholder: "Français" },
  { label: "Fuseau horaire", placeholder: "Europe/Paris" },
  { label: "Pays",           placeholder: "France" },
];

const NOTIFICATIONS = [
  "Nouvelles commandes",
  "Rupture de stock",
  "Paiements reçus",
  "Avis clients",
  "Rapports hebdomadaires",
];

export function SettingsPage({ t }: { t: ThemeTokens }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Profile */}
      <Card t={t}>
        <SectionTitle t={t} title="Profil de la boutique" sub="Informations générales" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {PROFILE_FIELDS.map((f, i) => (
            <FormField key={i} t={t} label={f.label} placeholder={f.placeholder} type={f.type} />
          ))}
        </div>
        <PrimaryButton t={t} style={{ marginTop: "20px" }}>Enregistrer</PrimaryButton>
      </Card>

      {/* App settings */}
      <Card t={t}>
        <SectionTitle t={t} title="Paramètres de l'application" sub="Localisation et préférences" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {APP_FIELDS.map((f, i) => (
            <FormField key={i} t={t} label={f.label} placeholder={f.placeholder} />
          ))}
        </div>
        <PrimaryButton t={t} style={{ marginTop: "20px" }}>Enregistrer</PrimaryButton>
      </Card>

      {/* Notifications */}
      <Card t={t}>
        <SectionTitle t={t} title="Notifications" sub="Gérez vos alertes" />
        {NOTIFICATIONS.map((n, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 0",
              borderBottom: i < NOTIFICATIONS.length - 1 ? `1px solid ${t.border}` : "none",
            }}
          >
            <span style={{ fontSize: "0.875rem", color: t.text, fontWeight: 500 }}>{n}</span>
            {/* Toggle */}
            <div
              style={{
                width: "44px",
                height: "24px",
                borderRadius: "12px",
                background: i % 2 === 0 ? t.accent : t.border,
                position: "relative",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
            >
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background: "#fff",
                  position: "absolute",
                  top: "3px",
                  left: i % 2 === 0 ? "23px" : "3px",
                  transition: "left 0.2s",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                }}
              />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
