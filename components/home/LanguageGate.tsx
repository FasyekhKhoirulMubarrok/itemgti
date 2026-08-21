"use client";

import type { Lang } from "@/lib/i18n";

export default function LanguageGate({ onPick }: { onPick: (l: Lang) => void }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        background: "radial-gradient(120% 90% at 12% 0%, #1c4a63 0%, #121c2e 55%, #0d1524 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
      }}
    >
      <div className="itg-rise" style={{ width: "min(560px,100%)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 34 }}>
          <img
            src="/assets/owner.jpeg"
            alt="itemgti"
            style={{ width: 34, height: 34, borderRadius: 10, objectFit: "cover", objectPosition: "50% 40%" }}
          />
          <span style={{ fontFamily: "var(--font-heading),monospace", fontSize: 19, letterSpacing: "-.02em" }}>
            itemgti
          </span>
        </div>
        <div
          style={{
            fontFamily: "var(--font-heading),monospace",
            fontSize: 11,
            letterSpacing: ".18em",
            textTransform: "uppercase",
            color: "var(--color-accent-300)",
            marginBottom: 14,
          }}
        >
          Pilih bahasa / Select language
        </div>
        <h1 style={{ fontSize: 31, margin: "0 0 14px", letterSpacing: "-.03em" }}>
          Jual &amp; Beli DL / BGL Growtopia
        </h1>
        <p style={{ margin: "0 0 34px", maxWidth: "46ch", color: "color-mix(in srgb,var(--color-text) 62%,transparent)", fontSize: 14 }}>
          Store terpercaya sejak 2021 — DL, BGL, akun, midman &amp; jasa take BGL Donation Box.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={() => onPick("id")} style={{ padding: "12px 22px", fontSize: 14 }}>
            Bahasa Indonesia
          </button>
          <button className="btn btn-secondary" onClick={() => onPick("en")} style={{ padding: "12px 22px", fontSize: 14 }}>
            English
          </button>
        </div>
        <div
          style={{
            marginTop: 44,
            height: 1,
            background: "linear-gradient(to right,transparent,var(--color-divider) 48px,var(--color-divider) calc(100% - 48px),transparent)",
          }}
        />
        <div style={{ marginTop: 14, display: "flex", gap: 20, flexWrap: "wrap", fontSize: 11, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
          <span>@itemgtii</span>
          <span>WA 0895-3850-24325</span>
          <span>Est. 2021</span>
        </div>
      </div>
    </div>
  );
}
