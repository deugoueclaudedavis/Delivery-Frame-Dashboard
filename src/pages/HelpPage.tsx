import { useState } from "react";
import { ThemeTokens } from "../theme";
import { SectionTitle, Card, FormField, PrimaryButton } from "../components/ui";

const FAQS = [
  {
    q: "Comment ajouter un nouveau produit ?",
    a: "Rendez-vous sur la page Produits et cliquez sur '+ Ajouter un produit'. Remplissez les informations requises et publiez.",
  },
  {
    q: "Comment gérer les remboursements ?",
    a: "Depuis la page Transactions, sélectionnez la transaction concernée et utilisez l'option 'Rembourser'.",
  },
  {
    q: "Comment exporter mes données ?",
    a: "Chaque page propose un bouton d'export CSV. Pour un export complet, utilisez Paramètres > Export des données.",
  },
  {
    q: "Comment activer les notifications ?",
    a: "Allez dans Paramètres > Notifications et activez les alertes souhaitées.",
  },
  {
    q: "Comment modifier les informations de ma boutique ?",
    a: "Accédez à Paramètres > Profil de la boutique pour mettre à jour vos informations.",
  },
];

const HELP_CARDS = [
  { title: "Documentation", desc: "Guides complets et tutoriels",  icon: "📚", },
  { title: "Support",       desc: "Contactez notre équipe",        icon: "💬", },
  { title: "Vidéos",        desc: "Tutoriels pas à pas",           icon: "🎬", },
];

export function HelpPage({ t }: { t: ThemeTokens }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Quick links */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
        {HELP_CARDS.map((item, i) => (
          <div
            key={i}
            style={{
              background: t.card,
              borderRadius: "16px",
              padding: "24px",
              boxShadow: t.shadowCard,
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <div style={{ fontSize: "2rem", marginBottom: "10px" }}>{item.icon}</div>
            <h3 style={{ margin: "0 0 4px", color: t.text, fontSize: "0.95rem", fontWeight: 700 }}>
              {item.title}
            </h3>
            <p style={{ margin: 0, color: t.textMuted, fontSize: "0.8rem" }}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <Card t={t}>
        <SectionTitle t={t} title="Questions fréquentes" sub="Trouvez rapidement une réponse" />
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {FAQS.map((faq, i) => (
            <div key={i} style={{ border: `1px solid ${t.border}`, borderRadius: "12px", overflow: "hidden" }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  background: open === i ? t.accentSoft : "transparent",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "background 0.2s",
                }}
              >
                <span style={{ fontSize: "0.88rem", fontWeight: 600, color: t.text }}>{faq.q}</span>
                <span style={{ color: t.accent, fontWeight: 700, fontSize: "1.1rem" }}>
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <div style={{ padding: "0 16px 14px", fontSize: "0.83rem", color: t.textSub, lineHeight: 1.6 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Contact form */}
      <Card t={t}>
        <SectionTitle t={t} title="Contacter le support" sub="Nous répondons sous 24h" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <FormField t={t} label="Sujet" placeholder="Décrivez votre problème" />
          <FormField t={t} label="Email" placeholder="votre@email.com" type="email" />
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: t.textSub, marginBottom: "6px" }}>
              Message
            </label>
            <textarea
              placeholder="Décrivez votre problème en détail..."
              rows={4}
              style={{
                width: "100%",
                padding: "10px 14px",
                border: `1.5px solid ${t.border}`,
                borderRadius: "10px",
                fontSize: "0.875rem",
                fontFamily: "inherit",
                background: t.input,
                color: t.text,
                outline: "none",
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />
          </div>
        </div>
        <PrimaryButton t={t} style={{ marginTop: "16px" }}>Envoyer le message</PrimaryButton>
      </Card>
    </div>
  );
}
