"use client";

import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";

export default function Hero({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  const online = settings.status === "online";
  const heroStatus = `${online ? "Online" : "Offline"} · ${settings.hours}`;

  return (
    <div id="top" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "relative", height: 520 }} className="hero-box">
        <img
          src="/assets/owner.jpeg"
          alt=""
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 36%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(100deg,#0d1524 6%,color-mix(in srgb,#121c2e 76%,transparent) 44%,color-mix(in srgb,#121c2e 18%,transparent) 100%)",
          }}
        />
        <div
          className="container-x"
          style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}
        >
          <div style={{ maxWidth: 640 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
              <span className="itg-dot" style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--color-accent)" }} />
              <span
                style={{
                  fontFamily: "var(--font-heading),monospace",
                  fontSize: 11,
                  letterSpacing: ".16em",
                  textTransform: "uppercase",
                  color: "var(--color-accent-300)",
                }}
              >
                {heroStatus}
              </span>
            </div>
            <h1 className="hero-h1" style={{ fontSize: 37, lineHeight: 1.25, letterSpacing: "-.035em", margin: "0 0 14px" }}>
              {L("Jual & Beli ", "Buy & Sell ")}
              <span style={{ color: "var(--color-accent)" }}>DL</span> / <span style={{ color: "var(--color-accent)" }}>BGL</span>
              {L(" Growtopia, tanpa drama.", " Growtopia, no drama.")}
            </h1>
            <p style={{ maxWidth: "46ch", fontSize: 15.5, color: "color-mix(in srgb,var(--color-text) 74%,transparent)", margin: "0 0 22px" }}>
              {L(
                "Kamu transaksi langsung sama tim kami. Kirim DL di bawah 1 menit, chat kamu dibales cepet.",
                "You deal straight with our team. Sending DL takes under a minute, and your chat gets answered fast."
              )}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a
                className="btn btn-primary"
                href={waLink(settings.wa)}
                target="_blank"
                rel="noreferrer"
                style={{ padding: "11px 20px", background: "color-mix(in srgb,#121c2e 60%,transparent)" }}
              >
                <img src="/assets/whatsapp.png" alt="" style={{ width: 17, height: 17 }} />
                {L("Order via WhatsApp", "Order via WhatsApp")}
              </a>
              <a
                className="btn btn-secondary"
                href="#rate"
                style={{ padding: "11px 20px", background: "color-mix(in srgb,#121c2e 55%,transparent)" }}
              >
                {L("Lihat Rate Hari Ini", "Today's rate")}
              </a>
            </div>
          </div>
        </div>

        {/* Stat blocks kanan bawah (desktop) */}
        <div className="hidden md:flex" style={{ position: "absolute", right: 0, bottom: 0, gap: 1 }}>
          <Stat big="1jt+" small={L("transaksi", "transactions")} />
          <Stat big="2021" small={L("berdiri", "established")} />
          <Stat big="1–2 mnt" small={L("balas chat", "reply time")} />
        </div>
      </div>
    </div>
  );
}

function Stat({ big, small }: { big: string; small: string }) {
  return (
    <div style={{ padding: "14px 20px", background: "color-mix(in srgb,#121c2e 84%,transparent)", backdropFilter: "blur(8px)" }}>
      <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 22 }}>{big}</div>
      <div style={{ fontSize: 10.5, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>{small}</div>
    </div>
  );
}
