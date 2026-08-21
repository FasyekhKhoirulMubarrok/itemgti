"use client";

import { useLang } from "@/lib/i18n";

export default function Steps() {
  const { L } = useLang();
  const steps = [
    {
      no: "01",
      title: L("Cek rate di web", "Check the rate here"),
      body: L("Buka tabel rate, hitung pakai kalkulator, kamu langsung tahu totalnya.", "Open the rate table, run the calculator, and you already know the total."),
    },
    {
      no: "02",
      title: L("Chat kami di WhatsApp", "Chat us on WhatsApp"),
      body: L("Sebutin nominal dan GrowID / world kamu. Dibales 1–2 menit.", "Tell us the amount and your GrowID / world. Replies in 1–2 minutes."),
    },
    {
      no: "03",
      title: L("Bayar duluan", "Pay first"),
      body: L("QRIS, e-wallet, bank atau crypto, terserah kamu. Tidak ada minimal transaksi.", "QRIS, e-wallet, bank or crypto — whichever you prefer. No minimum order."),
    },
    {
      no: "04",
      title: L("DL / BGL dikirim", "DL / BGL sent"),
      body: L("Kurang dari 1 menit untuk DL & BGL, 5–20 menit untuk akun.", "Under a minute for DL & BGL; 5–20 minutes for accounts."),
    },
  ];

  return (
    <section id="cara" style={{ padding: "80px 0 0" }}>
      <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>{L("Cara Transaksi", "How it works")}</h6>
      <h2 style={{ margin: "0 0 26px", letterSpacing: "-.025em", fontSize: 22 }}>
        {L("Empat langkah, kelar dalam menit.", "Four steps, done in minutes.")}
      </h2>
      <div className="grid-4">
        {steps.map((s, i) => (
          <div key={i} className="card elev-sm" style={{ padding: 18, gap: 8 }}>
            <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 22, color: "var(--color-accent)" }}>{s.no}</div>
            <div className="card-title">{s.title}</div>
            <p className="card-body">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
