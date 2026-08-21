"use client";

import { useLang } from "@/lib/i18n";
import type { SettingsDTO } from "@/lib/types";

export default function Footer({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  return (
    <footer
      className="container-x"
      style={{
        marginTop: 70,
        padding: "24px 40px 40px",
        borderTop: "1px solid var(--color-divider)",
        display: "flex",
        justifyContent: "space-between",
        gap: 18,
        flexWrap: "wrap",
        fontSize: 11.5,
        color: "color-mix(in srgb,var(--color-text) 45%,transparent)",
      }}
    >
      <span>© 2026 itemgti — Jual &amp; Beli DL / BGL Growtopia</span>
      <span style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <a href={"https://instagram.com/" + settings.ig} target="_blank" rel="noreferrer">
          Instagram @{settings.ig}
        </a>
        <a href={settings.chWa} target="_blank" rel="noreferrer">
          {L("Saluran WhatsApp", "WA channel")}
        </a>
        <a href={settings.chIg} target="_blank" rel="noreferrer">
          {L("Saluran Instagram", "IG channel")}
        </a>
      </span>
    </footer>
  );
}
