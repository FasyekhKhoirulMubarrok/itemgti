"use client";

import { useLang } from "@/lib/i18n";

export default function WhyUs() {
  const { L } = useLang();

  const cards: { emoji: string; title: string; body: string; badges: string[] }[] = [
    {
      emoji: "✅",
      title: L("Terpercaya", "Trusted"),
      body: L(
        "Kami sudah menghandle lebih dari jutaan transaksi karena store kami berdiri dari tahun 2021. Bisa kamu lihat dari testi kami, lebih banyak lagi di Instagram @itemgtii.",
        "Over a million transactions handled since we opened in 2021 — check our reviews, and plenty more on Instagram @itemgtii."
      ),
      badges: ["Est. 2021", "1jt+ transaksi"],
    },
    {
      emoji: "⚡",
      title: L("Respon Cepat", "Fast replies"),
      body: L(
        "Chat kamu dibales kurang dari 1–2 menit, dan kirim DL / BGL diproses di bawah 1 menit.",
        "Your chat gets answered in 1–2 minutes, and DL / BGL sending is processed in under a minute."
      ),
      badges: [L("Balas 1–2 menit", "Reply 1–2 min"), L("Kirim <1 menit", "Send <1 min")],
    },
    {
      emoji: "⏰",
      title: L("Online 07.00 – 02.00 WIB", "Online 07.00 – 02.00 WIB"),
      body: L(
        "Tim kami jaga hampir sepanjang hari. Mau order pagi atau tengah malam, tetap ada yang balas.",
        "We are on almost all day. Order in the morning or past midnight — someone still answers."
      ),
      badges: [L("19 jam / hari", "19 hrs / day")],
    },
    {
      emoji: "🔒",
      title: L("Harga Update & Ter-Murah", "Always-updated, lowest price"),
      body: L(
        "Rate jual & beli kami di-update terus dan kami pastikan jadi harga terbaik yang pernah ada.",
        "Our buy & sell rates are updated constantly, and we make sure they are the best around."
      ),
      badges: [L("Update harian", "Updated daily")],
    },
    {
      emoji: "🤝",
      title: L("Nego Harga", "Price negotiable"),
      body: L(
        "Transaksi besar bisa nego harga. Kami sangat terbuka untuk negosiasi, tinggal chat aja.",
        "Big deals can be negotiated. We are wide open to it — just chat us."
      ),
      badges: [L("Nominal besar", "Big amounts")],
    },
    {
      emoji: "🛒",
      title: L("Ready Semua Pembayaran", "Every payment method"),
      body: L(
        "QRIS, E-Wallet, Bank Indonesia, Bank Malaysia dan juga Crypto — semua kami terima.",
        "QRIS, e-wallets, Indonesian banks, Malaysian banks and crypto — all accepted."
      ),
      badges: ["QRIS", "🇮🇩 Bank & E-Wallet", "🇲🇾 Malaysia", "Crypto"],
    },
  ];

  return (
    <section id="kenapa" style={{ padding: "80px 0 0" }}>
      <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>{L("Kenapa Harus itemgti?", "Why itemgti?")}</h6>
      <h2 style={{ margin: "0 0 26px", letterSpacing: "-.025em", maxWidth: "24ch", fontSize: 22 }}>
        {L("Enam alasan kamu bakal balik lagi.", "Six reasons people keep coming back.")}
      </h2>
      <div className="grid-3">
        {cards.map((c, i) => (
          <div key={i} className="card elev-sm hover-md" style={{ padding: 20, gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "var(--color-accent-900)",
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                }}
              >
                <span style={{ fontSize: 19, lineHeight: 1 }}>{c.emoji}</span>
              </div>
              <div className="card-title" style={{ margin: 0 }}>
                {c.title}
              </div>
            </div>
            <p className="card-body">{c.body}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto", paddingTop: 4 }}>
              {c.badges.map((b, j) => (
                <span key={j} className="tag tag-neutral" style={{ whiteSpace: "nowrap" }}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
