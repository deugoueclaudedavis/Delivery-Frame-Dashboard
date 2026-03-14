import React from "react";
import { ThemeTokens } from "../theme";

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({
  t,
  children,
  style,
}: {
  t: ThemeTokens;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: t.card,
        borderRadius: "16px",
        padding: "24px",
        boxShadow: t.shadowCard,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── SectionTitle ─────────────────────────────────────────────────────────────
export function SectionTitle({
  t,
  title,
  sub,
}: {
  t: ThemeTokens;
  title: string;
  sub?: string;
}) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <h2
        style={{
          margin: 0,
          fontSize: "1.05rem",
          fontWeight: 800,
          color: t.text,
        }}
      >
        {title}
      </h2>
      {sub && (
        <p style={{ margin: "2px 0 0", fontSize: "0.78rem", color: t.textMuted }}>
          {sub}
        </p>
      )}
    </div>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────
export function StatCard({
  t,
  title,
  value,
  sub,
  badge,
  accent,
}: {
  t: ThemeTokens;
  title: string;
  value: string;
  sub: string;
  badge?: { label: string; up: boolean };
  accent?: boolean;
}) {
  return (
    <div
      style={{
        background: accent ? t.cardAlt : t.card,
        borderRadius: "16px",
        padding: "22px 24px",
        boxShadow: t.shadowCard,
        position: "relative",
        overflow: "hidden",
        flex: 1,
      }}
    >
      {accent && (
        <div
          style={{
            position: "absolute",
            top: "-20px",
            right: "-20px",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
          }}
        />
      )}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "10px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.75rem",
            fontWeight: 600,
            color: accent ? "rgba(255,255,255,0.75)" : t.textSub,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </p>
        {badge && (
          <span
            style={{
              background: badge.up
                ? "rgba(16,185,129,0.15)"
                : "rgba(239,68,68,0.15)",
              color: badge.up ? "#10B981" : "#EF4444",
              fontSize: "0.7rem",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: "20px",
            }}
          >
            {badge.up ? "+" : ""}
            {badge.label}
          </span>
        )}
      </div>
      <p
        style={{
          margin: "0 0 4px",
          fontSize: "1.6rem",
          fontWeight: 800,
          color: accent ? "#FFFFFF" : t.text,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </p>
      <p
        style={{
          margin: 0,
          fontSize: "0.75rem",
          color: accent ? "rgba(255,255,255,0.6)" : t.textMuted,
        }}
      >
        {sub}
      </p>
    </div>
  );
}

// ─── FilterTabs ───────────────────────────────────────────────────────────────
export function FilterTabs({
  t,
  options,
  active,
  onChange,
}: {
  t: ThemeTokens;
  options: string[];
  active: number;
  onChange: (i: number) => void;
}) {
  return (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
      {options.map((opt, i) => (
        <button
          key={i}
          onClick={() => onChange(i)}
          style={{
            padding: "6px 14px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            background: active === i ? t.accent : t.accentSoft,
            color: active === i ? "#fff" : t.textSub,
            fontSize: "0.78rem",
            fontWeight: 600,
            fontFamily: "inherit",
            transition: "all 0.2s",
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

// ─── PrimaryButton ────────────────────────────────────────────────────────────
export function PrimaryButton({
  t,
  children,
  onClick,
  style,
}: {
  t: ThemeTokens;
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "9px 20px",
        background: t.accent,
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        fontSize: "0.82rem",
        fontWeight: 700,
        cursor: "pointer",
        fontFamily: "inherit",
        transition: "opacity 0.2s",
        ...style,
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.opacity = "0.88")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.opacity = "1")
      }
    >
      {children}
    </button>
  );
}

// ─── FormField ────────────────────────────────────────────────────────────────
export function FormField({
  t,
  label,
  placeholder,
  type = "text",
}: {
  t: ThemeTokens;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontSize: "0.8rem",
          fontWeight: 600,
          color: t.textSub,
          marginBottom: "6px",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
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
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

// ─── StatusBadge ──────────────────────────────────────────────────────────────
export function StatusBadge({
  label,
  color,
}: {
  label: string;
  color: string;
}) {
  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: "20px",
        fontSize: "0.72rem",
        fontWeight: 700,
        background: `${color}20`,
        color,
      }}
    >
      {label}
    </span>
  );
}

// ─── TooltipStyle helper (for recharts) ───────────────────────────────────────
export function tooltipStyle(t: ThemeTokens) {
  return {
    background: t.card,
    border: `1px solid ${t.border}`,
    borderRadius: 10,
    color: t.text,
    fontSize: "0.8rem",
  };
}
