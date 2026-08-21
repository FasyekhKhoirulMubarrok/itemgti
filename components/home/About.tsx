"use client";

import { useLang } from "@/lib/i18n";
import { prettyWa, waLink } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";

export default function About({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  return (
    <section id="tentang" style={{ padding: "80px 0 0" }}>
      <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,300px)", gap: 40, alignItems: "start" }}>
        <div>
          <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>{L("Tentang itemgti", "About")}</h6>
          <h2 style={{ margin: "0 0 16px", letterSpacing: "-.025em", maxWidth: "26ch", fontSize: 22 }}>
            {L("Jalur langsung ke tim kami, tanpa perantara.", "A direct line to our team — nothing in between.")}
          </h2>
          <p style={{ maxWidth: "62ch", fontSize: 15, color: "color-mix(in srgb,var(--color-text) 68%,transparent)" }}>
            {L(
              "itemgti merupakan layanan digital yang menyediakan transaksi langsung dengan tim kami untuk kebutuhan jual beli DL & BGL, akun Growtopia, dan juga hal-hal yang berhubungan langsung dengan Growtopia.",
              "itemgti is a digital service providing direct transactions with our team for buying and selling DL & BGL, Growtopia accounts, and anything else connected to Growtopia."
            )}
          </p>
          <p style={{ maxWidth: "62ch", fontSize: 15, color: "color-mix(in srgb,var(--color-text) 68%,transparent)" }}>
            {L(
              "Website ini adalah pusat informasi langsung dan jalur resmi buat kamu menghubungi itemgti. Kontak yang tercantum di sini satu-satunya kontak resmi kami.",
              "This website is our information centre and the official channel to reach itemgti. The contacts listed here are the only ones we use — anything else is not us."
            )}
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
            <a className="btn btn-primary" href={waLink(settings.wa)} target="_blank" rel="noreferrer" style={{ padding: "11px 18px" }}>
              <img src="/assets/whatsapp.png" alt="" style={{ width: 17, height: 17 }} />
              WhatsApp · {prettyWa(settings.wa)}
            </a>
            <a className="btn btn-secondary" href={"https://instagram.com/" + settings.ig} target="_blank" rel="noreferrer" style={{ padding: "11px 18px" }}>
              <img src="/assets/instagram.png" alt="" style={{ width: 17, height: 17 }} />
              Instagram · @{settings.ig}
            </a>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
            <img src="/assets/owner.jpeg" alt="itemgti" style={{ width: "100%", height: 280, objectFit: "cover" }} />
          </div>
          <div className="card elev-sm" style={{ padding: 16, gap: 9 }}>
            <Row label={L("Jam operasional", "Hours")} value={settings.hours} />
            <Row label={L("Berdiri", "Since")} value="2021" />
            <Row label={L("Pembayaran", "Payments")} value="QRIS · E-Wallet · Bank · Crypto" />
          </div>
        </div>
      </div>
    </section>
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
