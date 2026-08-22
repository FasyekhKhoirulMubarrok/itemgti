"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";

export default function Navbar({
  settings,
  home = false,
}: {
  settings: SettingsDTO;
  home?: boolean;
}) {
  const { lang, setLang, L } = useLang();
  const [statusOpen, setStatusOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const online = settings.status === "online";
  const hx = (hash: string) => (home ? hash : "/" + hash);

  const links: { href: string; label: string }[] = [
    { href: hx("#rate"), label: L("Rate", "Rate") },
    { href: hx("#kenapa"), label: L("Kenapa Kami", "Why us") },
    { href: hx("#cara"), label: L("Cara Transaksi", "How to") },
    { href: "/katalog", label: L("Katalog", "Accounts") },
    { href: hx("#testimoni"), label: L("Testimoni", "Screenshots") },
    { href: hx("#ulasan"), label: L("Ulasan", "Reviews") },
    { href: "/faq", label: "FAQ" },
    { href: hx("#tentang"), label: L("Tentang", "About") },
  ];

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "color-mix(in srgb,#121c2e 86%,transparent)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--color-divider)",
      }}
    >
      <nav
        className="container-x"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "11px 40px",
          flexWrap: "wrap",
          rowGap: 8,
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 14, flex: "none", marginRight: "auto" }}>
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "var(--color-text)",
              fontFamily: "var(--font-heading),monospace",
              fontSize: 18,
            }}
          >
            <img
              src="/assets/owner.jpeg"
              alt="itemgti"
              style={{ width: 28, height: 28, borderRadius: 4, objectFit: "cover", objectPosition: "50% 40%" }}
            />
            itemgti
          </Link>

          <span style={{ position: "relative", flex: "none" }}>
            <button
              onClick={() => setStatusOpen((v) => !v)}
              title={`${online ? "Online" : "Offline"} · ${L("buka", "open")} ${settings.hours}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "5px 9px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--color-divider)",
                background: "transparent",
                cursor: "pointer",
                color: online ? "var(--color-online)" : "var(--color-neutral-500)",
                fontFamily: "var(--font-heading),monospace",
                fontSize: 11.5,
              }}
            >
              <span
                className="itg-dot"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: online ? "var(--color-online)" : "var(--color-neutral-600)",
                }}
              />
              {online ? "Online" : "Offline"}
            </button>
            {statusOpen && (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: "calc(100% + 9px)",
                  zIndex: 60,
                  width: 238,
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                  padding: 14,
                  background: "var(--color-surface)",
                  boxShadow: "var(--shadow-md)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <Row label={L("Status", "Status")} value={online ? "Online" : "Offline"} valueColor={online ? "var(--color-online)" : "var(--color-neutral-500)"} />
                <Row label={L("Jam buka", "Hours")} value={settings.hours} />
                <Row label={L("Balas chat", "Reply")} value={L("1–2 menit", "1–2 minutes")} />
                <span style={{ height: 1, background: "var(--color-divider)" }} />
                <a href={settings.chWa} target="_blank" rel="noreferrer" style={{ fontSize: 12 }}>
                  {L("Saluran rate WhatsApp", "WA rate channel")}
                </a>
                <a href={settings.chIg} target="_blank" rel="noreferrer" style={{ fontSize: 12 }}>
                  {L("Saluran Instagram", "IG channel")}
                </a>
              </span>
            )}
          </span>
        </span>

        {/* Menu desktop */}
        <span
          className="no-scrollbar hidden lg:flex"
          style={{ gap: 20, alignItems: "center", minWidth: 0, flex: "1 1 auto", overflowX: "auto", whiteSpace: "nowrap" }}
        >
          {links.map((l) => (
            <Link key={l.href + l.label} href={l.href} style={{ color: "var(--color-text)", fontSize: 14 }}>
              {l.label}
            </Link>
          ))}
        </span>

        <span style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
          <div className="seg" style={{ flex: "none" }}>
            <button className="seg-opt" data-on={lang === "id"} onClick={() => setLang("id")}>
              ID
            </button>
            <button className="seg-opt" data-on={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>

          {/* Hamburger (mobile) */}
          <button
            className="btn btn-secondary btn-icon lg:hidden"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            style={{ borderColor: "var(--color-divider)" }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <a className="btn btn-primary hidden lg:inline-flex" href={waLink(settings.wa)} target="_blank" rel="noreferrer" style={{ flex: "none" }}>
            <img src="/assets/whatsapp.png" alt="" style={{ width: 16, height: 16 }} />
            {L("Hubungi Kami", "Chat us")}
          </a>
        </span>
      </nav>

      {/* Dropdown menu mobile */}
      {menuOpen && (
        <div
          className="lg:hidden"
          style={{
            padding: "10px 18px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            borderTop: "1px solid var(--color-divider)",
          }}
        >
          {links.map((l) => (
            <Link
              key={"m" + l.href + l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ padding: "9px 4px", color: "var(--color-text)" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            className="btn btn-primary"
            href={waLink(settings.wa)}
            target="_blank"
            rel="noreferrer"
            style={{ marginTop: 8, justifyContent: "center" }}
          >
            <img src="/assets/whatsapp.png" alt="" style={{ width: 16, height: 16 }} />
            {L("Hubungi Kami", "Chat us")}
          </a>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <span style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
      <span className="text-muted">{label}</span>
      <span style={{ color: valueColor }}>{value}</span>
    </span>
  );
}
