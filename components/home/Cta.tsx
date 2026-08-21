"use client";

import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";

export default function Cta({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  return (
    <section style={{ padding: "70px 0 0" }}>
      <div
        style={{
          borderRadius: "var(--radius-lg)",
          padding: 34,
          background: "var(--color-surface)",
          boxShadow: "var(--shadow-sm)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 22,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div style={{ fontFamily: "Silkscreen,monospace", fontSize: 22, lineHeight: 1.3, textTransform: "uppercase" }}>
            {L("Siap transaksi? Chat kami sekarang.", "Ready to deal? Chat us now.")}
          </div>
          <div style={{ fontSize: 13, color: "color-mix(in srgb,var(--color-text) 55%,transparent)", marginTop: 5 }}>
            {L("Tidak ada minimal transaksi — customer baru sangat kami terima.", "No minimum transaction — new customers very welcome.")}
          </div>
        </div>
        <a className="btn btn-primary" href={waLink(settings.wa)} target="_blank" rel="noreferrer" style={{ padding: "13px 24px", fontSize: 15 }}>
          <img src="/assets/whatsapp.png" alt="" style={{ width: 18, height: 18 }} />
          {L("Chat WhatsApp", "Chat on WhatsApp")}
        </a>
      </div>
    </section>
  );
}
