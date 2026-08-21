"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWa from "@/components/FloatingWa";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/format";
import type { FaqDTO, SettingsDTO } from "@/lib/types";

export default function FaqClient({
  settings,
  faqs,
}: {
  settings: SettingsDTO;
  faqs: FaqDTO[];
}) {
  const { L } = useLang();
  const [open, setOpen] = useState(0);

  return (
    <>
      <Navbar settings={settings} />
      <main className="container-x" style={{ paddingBottom: 60 }}>
        <section style={{ padding: "44px 0 0" }}>
          <Link href="/" style={{ fontSize: 12 }}>
            ← {L("Kembali ke halaman utama", "Back to home")}
          </Link>
          <h6 style={{ color: "var(--color-accent)", margin: "16px 0 12px" }}>FAQ</h6>
          <h1 style={{ fontSize: 34, margin: "0 0 12px", maxWidth: "24ch" }}>
            {L("Pertanyaan yang sering masuk", "Questions we get a lot")}
          </h1>
          <p style={{ margin: "0 0 30px", maxWidth: "56ch", fontSize: 15, color: "color-mix(in srgb,var(--color-text) 68%,transparent)" }}>
            {L("Kalau jawabannya belum ada di sini, chat aja — dibales 1–2 menit.", "If the answer is not here, just chat — replies in 1–2 minutes.")}
          </p>

          <div className="faq-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr)", gap: 26, alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {faqs.map((f, i) => (
                <div key={f.id} style={{ borderBottom: "1px solid var(--color-divider)" }}>
                  <button
                    onClick={() => setOpen(open === i ? -1 : i)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                      padding: "17px 2px",
                      background: "transparent",
                      border: 0,
                      cursor: "pointer",
                      color: "var(--color-text)",
                      fontFamily: "var(--font-heading),monospace",
                      fontSize: 15.5,
                      textAlign: "left",
                    }}
                  >
                    <span>{f.q}</span>
                    <span style={{ color: "var(--color-accent)", fontSize: 19, lineHeight: 1 }}>{open === i ? "−" : "+"}</span>
                  </button>
                  {open === i && (
                    <p
                      style={{
                        margin: 0,
                        padding: "0 2px 18px",
                        maxWidth: "64ch",
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: "color-mix(in srgb,var(--color-text) 68%,transparent)",
                        whiteSpace: "pre-line",
                      }}
                    >
                      {f.a}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="card elev-sm" style={{ padding: 18, gap: 10 }}>
                <div className="card-kicker">{L("Masih bingung?", "Still unsure?")}</div>
                <div style={{ fontSize: 13.5, color: "color-mix(in srgb,var(--color-text) 68%,transparent)" }}>
                  {L(
                    "Chat langsung ke tim kami. Tidak ada minimal transaksi, dan nego terbuka untuk nominal besar.",
                    "Chat our team directly. No minimum order, and negotiation is open for big amounts."
                  )}
                </div>
                <a className="btn btn-primary btn-block" href={waLink(settings.wa)} target="_blank" rel="noreferrer">
                  <img src="/assets/whatsapp.png" alt="" style={{ width: 17, height: 17 }} />
                  {L("Chat WhatsApp", "Chat on WhatsApp")}
                </a>
                <a className="btn btn-secondary btn-block" href={"https://instagram.com/" + settings.ig} target="_blank" rel="noreferrer">
                  <img src="/assets/instagram.png" alt="" style={{ width: 17, height: 17 }} />
                  Instagram @{settings.ig}
                </a>
              </div>
              <div className="card elev-sm" style={{ padding: 18, gap: 9 }}>
                <Row label={L("Jam operasional", "Hours")} value={settings.hours} />
                <Row label={L("Berdiri", "Since")} value="2021" />
                <Row label={L("Pembayaran", "Payments")} value="QRIS · E-Wallet · Bank · Crypto" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
      <FloatingWa wa={settings.wa} />
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
      <span className="text-muted">{label}</span>
      <span>{value}</span>
    </div>
  );
}
