"use client";

import { useLang } from "@/lib/i18n";
import type { SettingsDTO } from "@/lib/types";

export default function Channels({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  return (
    <section style={{ padding: "80px 0 0" }}>
      <div
        className="about-grid"
        style={{
          borderRadius: "var(--radius-lg)",
          background: "linear-gradient(115deg,var(--color-section) 0%,#16324a 55%,#121c2e 100%)",
          padding: 30,
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) auto",
          gap: 24,
          alignItems: "center",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div>
          <h6 style={{ color: "var(--color-accent-300)", margin: "0 0 8px" }}>{L("Saluran Rate", "Rate channel")}</h6>
          <div style={{ fontFamily: "Silkscreen,monospace", fontSize: 19, lineHeight: 1.35, marginBottom: 8, textTransform: "uppercase" }}>
            {L("Dapat pemberitahuan RATE DL & BGL paling awal.", "Get DL & BGL rate updates first.")}
          </div>
          <p style={{ margin: 0, maxWidth: "52ch", fontSize: 13.5, color: "color-mix(in srgb,var(--color-text) 68%,transparent)" }}>
            {L(
              "Join saluran WhatsApp dan Instagram kami. Perubahan rate dan giveaway diumumkan di sana lebih dulu.",
              "Join our WhatsApp and Instagram channels — rate changes and giveaways get posted there first."
            )}
          </p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn btn-secondary" href={settings.chIg} target="_blank" rel="noreferrer" style={{ padding: "11px 18px", background: "color-mix(in srgb,var(--color-text) 8%,transparent)" }}>
            <img src="/assets/instagram.png" alt="" style={{ width: 18, height: 18 }} />
            {L("Saluran IG", "IG channel")}
          </a>
          <a className="btn btn-primary" href={settings.chWa} target="_blank" rel="noreferrer" style={{ padding: "11px 18px" }}>
            <img src="/assets/whatsapp.png" alt="" style={{ width: 18, height: 18 }} />
            {L("Saluran WA", "WA channel")}
          </a>
        </div>
      </div>
    </section>
  );
}
