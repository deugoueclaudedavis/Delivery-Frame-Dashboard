import { useState } from "react";

type View = "login" | "register" | "forgot";

type Theme = {
  pageBg: string; cardBg: string; leftPanelBg: string;
  primary: string; accent: string; logoText: string;
  title: string; text: string; textMuted: string; textSub: string;
  border: string; inputBg: string; inputBgFocus: string; buttonText: string;
  blob1: string; blob2: string; blob3: string; accentSoft: string; shadow: string;
  success: string; successSoft: string; successText: string;
};

const lightTheme: Theme = {
  pageBg: "#EDE9FE", cardBg: "#fff", leftPanelBg: "#F5F3FF",
  primary: "#6D28D9", accent: "#7C3AED", logoText: "#4C1D95",
  title: "#2E1065", text: "#111827", textMuted: "#6B7280", textSub: "#9CA3AF",
  border: "#E5E7EB", inputBg: "#FAFAFA", inputBgFocus: "#fff", buttonText: "#fff",
  blob1: "rgba(139,92,246,0.55)", blob2: "rgba(52,211,153,0.45)", blob3: "rgba(167,139,250,0.3)",
  accentSoft: "rgba(124,58,237,0.08)",
  shadow: "0 24px 64px rgba(109,40,217,0.15), 0 4px 16px rgba(0,0,0,0.06)",
  success: "#10B981",
  successSoft: "linear-gradient(135deg, rgba(52,211,153,0.12), rgba(52,211,153,0.06))",
  successText: "#065F46",
};

const darkTheme: Theme = {
  pageBg: "#07080F",
  cardBg: "#0C0F1A",
  leftPanelBg: "#080B15",
  primary: "#A78BFA",
  accent: "#C4B5FD",
  logoText: "#DDD6FE",
  title: "#F5F3FF",
  text: "#F1F5F9",
  textMuted: "#94A3B8",
  textSub: "#64748B",
  border: "#1A2035",
  inputBg: "#0F1629",
  inputBgFocus: "#141C32",
  buttonText: "#fff",
  blob1: "rgba(167,139,250,0.4)",
  blob2: "rgba(52,211,153,0.3)",
  blob3: "rgba(196,181,253,0.22)",
  accentSoft: "rgba(167,139,250,0.13)",
  shadow: "0 24px 80px rgba(0,0,0,0.7), 0 4px 24px rgba(0,0,0,0.5)",
  success: "#34D399",
  successSoft: "linear-gradient(135deg, rgba(52,211,153,0.18), rgba(52,211,153,0.08))",
  successText: "#6EE7B7",
};

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.93 19.07 1.41-1.41"/><path d="m17.66 6.34 1.41-1.41"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
  </svg>
);

const ThemeToggle = ({ theme, setTheme, t }: { theme: 'light'|'dark'; setTheme: (v:'light'|'dark')=>void; t: Theme }) => (
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    style={{
      position:'absolute', top:'20px', right:'20px',
      background: t.inputBg, border:`1.5px solid ${t.border}`,
      borderRadius:'50%', width:'40px', height:'40px',
      display:'flex', alignItems:'center', justifyContent:'center',
      cursor:'pointer', color: t.textMuted, transition:'all 0.2s', zIndex:10,
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor=t.accent; e.currentTarget.style.color=t.accent; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor=t.border; e.currentTarget.style.color=t.textMuted; }}
  >
    {theme === 'light' ? <MoonIcon/> : <SunIcon/>}
  </button>
);

const GradientBlob = ({ t, isDark }: { t: Theme; isDark: boolean }) => (
  <div style={{ position:"absolute", inset:0, overflow:"hidden", borderRadius:"1.5rem" }}>
    <div style={{ position:"absolute", top:"-20%", left:"-10%", width:"65%", height:"75%",
      background:`radial-gradient(circle, ${t.blob1} 0%, transparent 70%)`, filter:`blur(${isDark?55:40}px)` }}/>
    <div style={{ position:"absolute", bottom:"-10%", left:"10%", width:"60%", height:"65%",
      background:`radial-gradient(circle, ${t.blob2} 0%, transparent 70%)`, filter:`blur(${isDark?55:40}px)` }}/>
    <div style={{ position:"absolute", top:"30%", left:"20%", width:"50%", height:"50%",
      background:`radial-gradient(circle, ${t.blob3} 0%, transparent 70%)`, filter:`blur(${isDark?40:30}px)` }}/>
  </div>
);

const Logo = ({ t }: { t: Theme }) => (
  <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="4" height="12" rx="1" fill={t.primary}/>
      <rect x="10" y="2" width="4" height="20" rx="1" fill={t.primary}/>
      <rect x="18" y="8" width="4" height="8" rx="1" fill={t.primary}/>
    </svg>
    <span style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:"1rem", color:t.logoText }}>Frame</span>
  </div>
);

interface InputFieldProps {
  type: string; placeholder: string; value: string; onChange:(v:string)=>void;
  icon?: React.ReactNode; rightIcon?: React.ReactNode; t: Theme;
}

const InputField = ({ type, placeholder, value, onChange, icon, rightIcon, t }: InputFieldProps) => (
  <div style={{ position:"relative", marginBottom:"12px" }}>
    {icon && <div style={{ position:"absolute", left:"14px", top:"50%", transform:"translateY(-50%)", color:t.textSub, display:"flex", alignItems:"center" }}>{icon}</div>}
    <input
      type={type} placeholder={placeholder} value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width:"100%", padding: icon ? "13px 14px 13px 42px" : "13px 14px",
        paddingRight: rightIcon ? "42px" : "14px",
        border:`1.5px solid ${t.border}`, borderRadius:"10px",
        fontSize:"0.875rem", fontFamily:"'DM Sans',sans-serif",
        color:t.text, outline:"none", background:t.inputBg,
        boxSizing:"border-box", transition:"border-color 0.2s, box-shadow 0.2s, background 0.2s",
      }}
      onFocus={e => { e.target.style.borderColor=t.accent; e.target.style.boxShadow=`0 0 0 3px ${t.accent}28`; e.target.style.background=t.inputBgFocus; }}
      onBlur={e  => { e.target.style.borderColor=t.border; e.target.style.boxShadow="none"; e.target.style.background=t.inputBg; }}
    />
    {rightIcon && <div style={{ position:"absolute", right:"14px", top:"50%", transform:"translateY(-50%)", color:t.textSub, display:"flex", alignItems:"center", cursor:"pointer" }}>{rightIcon}</div>}
  </div>
);

const PrimaryButton = ({ children, onClick, t }: { children:React.ReactNode; onClick?:()=>void; t:Theme }) => (
  <button onClick={onClick} style={{
    width:"100%", padding:"13px",
    background:`linear-gradient(135deg, ${t.primary}, ${t.accent})`,
    color:"#fff", border:"none", borderRadius:"10px",
    fontSize:"0.9rem", fontWeight:600, fontFamily:"'DM Sans',sans-serif",
    cursor:"pointer", marginTop:"6px", transition:"opacity 0.2s, transform 0.15s", letterSpacing:"0.01em",
  }}
    onMouseEnter={e => { (e.target as HTMLButtonElement).style.opacity="0.88"; (e.target as HTMLButtonElement).style.transform="translateY(-1px)"; }}
    onMouseLeave={e => { (e.target as HTMLButtonElement).style.opacity="1"; (e.target as HTMLButtonElement).style.transform="translateY(0)"; }}
  >{children}</button>
);

const MailIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
const LockIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const UserIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const EyeIcon   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const ArrowIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>;

const features = [
  { icon:"chart",    title:"Tableau de bord complet", desc:"Visualisez vos ventes, commandes et performances en temps réel." },
  { icon:"edit",     title:"Gestion des produits",    desc:"Ajoutez, modifiez et organisez votre catalogue mobile facilement." },
  { icon:"activity", title:"Analyse des risques",     desc:"Détectez les anomalies et optimisez vos processus de vente." },
];

const LinkBtn = ({ onClick, accent, children }: { onClick:()=>void; accent:string; children:React.ReactNode }) => (
  <button onClick={onClick} style={{ background:"none", border:"none", color:accent, fontWeight:600, cursor:"pointer", fontFamily:"inherit", fontSize:"inherit", padding:0 }}>{children}</button>
);

const LegalNote = ({ t, action }: { t:Theme; action:string }) => (
  <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.72rem", color:t.textSub, textAlign:"center", marginTop:"16px", lineHeight:1.5 }}>
    En vous {action}, vous acceptez nos <span style={{ color:t.accent, cursor:"pointer" }}>Conditions d'utilisation</span> et notre <span style={{ color:t.accent, cursor:"pointer" }}>Politique de confidentialité</span>.
  </p>
);

const LoginView = ({ onSwitch, t }: { onSwitch:(v:View)=>void; t:Theme }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <>
      <div style={{ marginBottom:"28px" }}>
        <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.75rem", fontWeight:700, color:t.text, margin:"0 0 6px" }}>Bon retour 👋</h2>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.875rem", color:t.textMuted, margin:0 }}>
          Pas encore de compte ? <LinkBtn onClick={()=>onSwitch("register")} accent={t.accent}>S'inscrire</LinkBtn>
        </p>
      </div>
      <InputField t={t} type="email" placeholder="Adresse e-mail" value={email} onChange={setEmail} icon={<MailIcon/>}/>
      <InputField t={t} type="password" placeholder="Mot de passe" value={password} onChange={setPassword} icon={<LockIcon/>} rightIcon={<EyeIcon/>}/>
      <div style={{ textAlign:"right", marginBottom:"4px" }}>
        <button onClick={()=>onSwitch("forgot")} style={{ background:"none", border:"none", color:t.accent, fontSize:"0.8rem", fontFamily:"'DM Sans',sans-serif", cursor:"pointer", fontWeight:500 }}>Mot de passe oublié ?</button>
      </div>
      <PrimaryButton t={t}>Se connecter</PrimaryButton>
      <LegalNote t={t} action="connectant"/>
    </>
  );
};

const RegisterView = ({ onSwitch, t }: { onSwitch:(v:View)=>void; t:Theme }) => {
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [pwd,     setPwd]     = useState("");
  const [confirm, setConfirm] = useState("");
  return (
    <>
      <div style={{ marginBottom:"28px" }}>
        <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.75rem", fontWeight:700, color:t.text, margin:"0 0 6px" }}>Créer un compte</h2>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.875rem", color:t.textMuted, margin:0 }}>
          Déjà inscrit ? <LinkBtn onClick={()=>onSwitch("login")} accent={t.accent}>Se connecter</LinkBtn>
        </p>
      </div>
      <InputField t={t} type="text"     placeholder="Nom complet"               value={name}    onChange={setName}    icon={<UserIcon/>}/>
      <InputField t={t} type="email"    placeholder="Adresse e-mail"            value={email}   onChange={setEmail}   icon={<MailIcon/>}/>
      <InputField t={t} type="password" placeholder="Mot de passe"              value={pwd}     onChange={setPwd}     icon={<LockIcon/>} rightIcon={<EyeIcon/>}/>
      <InputField t={t} type="password" placeholder="Confirmer le mot de passe" value={confirm} onChange={setConfirm} icon={<LockIcon/>}/>
      <PrimaryButton t={t}>Créer mon compte</PrimaryButton>
      <LegalNote t={t} action="inscrivant"/>
    </>
  );
};

const ForgotView = ({ onSwitch, t }: { onSwitch:(v:View)=>void; t:Theme }) => {
  const [email, setEmail] = useState("");
  const [sent,  setSent]  = useState(false);
  return (
    <>
      <div style={{ marginBottom:"28px" }}>
        <button onClick={()=>onSwitch("login")} style={{ display:"flex", alignItems:"center", gap:"6px", background:"none", border:"none", color:t.textMuted, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:"0.85rem", marginBottom:"20px", padding:0 }}>
          <ArrowIcon/> Retour
        </button>
        <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.75rem", fontWeight:700, color:t.text, margin:"0 0 6px" }}>Mot de passe oublié</h2>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.875rem", color:t.textMuted, margin:0 }}>Saisissez votre e-mail pour recevoir un lien de réinitialisation.</p>
      </div>
      {sent ? (
        <div style={{ padding:"16px", borderRadius:"12px", background:t.successSoft, border:`1.5px solid ${t.success}4D`, textAlign:"center" }}>
          <div style={{ fontSize:"2rem", marginBottom:"8px" }}>✅</div>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.875rem", color:t.successText, margin:0, fontWeight:500 }}>E-mail envoyé à <strong>{email}</strong></p>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.8rem", color:t.textMuted, marginTop:"6px", marginBottom:0 }}>Vérifiez votre boîte de réception et vos spams.</p>
        </div>
      ) : (
        <>
          <InputField t={t} type="email" placeholder="Adresse e-mail" value={email} onChange={setEmail} icon={<MailIcon/>}/>
          <PrimaryButton t={t} onClick={() => email && setSent(true)}>Envoyer le lien</PrimaryButton>
        </>
      )}
    </>
  );
};

export default function AuthPages() {
  const [view,  setView]  = useState<View>("login");
  const [theme, setTheme] = useState<'light'|'dark'>('light');
  const isDark = theme === 'dark';
  const t = isDark ? darkTheme : lightTheme;

  const featureIcons = {
    chart:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2"><path d="M3 3h18v4H3zM3 10h11v4H3zM3 17h7v4H3z"/></svg>,
    edit:     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
    activity: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        input::placeholder { color: ${isDark ? '#3D4966' : '#9CA3AF'}; }
      `}</style>

      <div style={{ minHeight:"100vh", background:t.pageBg, display:"flex", alignItems:"center", justifyContent:"center", padding:"24px", fontFamily:"'DM Sans',sans-serif", transition:"background 0.3s" }}>
        <div style={{
          width:"100%", maxWidth:"900px", background:t.cardBg,
          borderRadius:"24px", overflow:"hidden", display:"flex",
          boxShadow:t.shadow, minHeight:"560px", position:"relative",
          border: isDark ? `1px solid ${t.border}` : "none",
          transition:"background 0.3s, box-shadow 0.3s",
        }}>
          <ThemeToggle theme={theme} setTheme={setTheme} t={t}/>

          {/* Panneau gauche */}
          <div style={{
            flex:"1 1 45%", background:t.leftPanelBg,
            position:"relative", padding:"48px 40px",
            display:"flex", flexDirection:"column", justifyContent:"space-between",
            overflow:"hidden",
            borderRight: isDark ? `1px solid ${t.border}` : "none",
          }}>
            <GradientBlob t={t} isDark={isDark}/>

            <div style={{ position:"relative", zIndex:1 }}>
              <h1 style={{
                fontFamily:"'DM Serif Display',serif", fontSize:"2.6rem", fontWeight:700,
                color:t.title, lineHeight:1.1, margin:"0 0 40px",
                textShadow: isDark ? "0 0 50px rgba(196,181,253,0.25)" : "none",
              }}>
                Gérez.<br/>Vendez.<br/>
                <em style={{ color:t.accent, fontStyle:"italic" }}>Accélérez.</em>
              </h1>

              <div style={{ display:"flex", flexDirection:"column", gap:"24px" }}>
                {features.map((f, i) => (
                  <div key={i} style={{ display:"flex", gap:"14px", alignItems:"flex-start" }}>
                    <div style={{
                      width:"38px", height:"38px", borderRadius:"10px",
                      background: isDark ? "rgba(196,181,253,0.14)" : `${t.accent}20`,
                      border: isDark ? "1px solid rgba(196,181,253,0.18)" : "none",
                      display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
                    }}>
                      {featureIcons[f.icon as keyof typeof featureIcons]}
                    </div>
                    <div>
                      <p style={{ fontWeight:700, fontSize:"0.9rem", color:t.text, margin:"0 0 3px" }}>{f.title}</p>
                      <p style={{ fontSize:"0.8rem", color:t.textMuted, margin:0, lineHeight:1.5 }}>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position:"relative", zIndex:1 }}><Logo t={t}/></div>
          </div>

          {/* Panneau droit */}
          <div style={{
            flex:"1 1 55%", padding:"48px 44px",
            display:"flex", flexDirection:"column", justifyContent:"center",
            background:t.cardBg, transition:"background 0.3s",
          }}>
            {view === "login"    && <LoginView    onSwitch={setView} t={t}/>}
            {view === "register" && <RegisterView onSwitch={setView} t={t}/>}
            {view === "forgot"   && <ForgotView   onSwitch={setView} t={t}/>}
          </div>
        </div>
      </div>
    </>
  );
}