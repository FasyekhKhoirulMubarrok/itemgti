"use client";
import { useLang } from "@/lib/i18n";
import { rp, waLink } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";
import { useSlides } from "./BannerCarousel";
type Mode = { setSell: (value: boolean) => void };
export function Trade({ settings, sell, setSell }: Mode & { settings: SettingsDTO; sell: boolean }) {
  const { L } = useLang(),
    rates = settings.rates;
  const action = sell ? L("Jual", "Sell") : L("Beli", "Buy");
  return (
    <>
      <div className="trade-controls">
        <strong>{L("Rate Produk", "Product rates")}</strong>
        <div className="trade-toggle">
          {[L("Beli", "Buy"), L("Jual", "Sell")].map((label, i) => (
            <button
              key={label}
              className={action === label ? "active" : ""}
              aria-pressed={action === label}
              onClick={() => setSell(i === 1)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="rate-cards">
        {[
          ["DL", "Diamond Lock", "dl.png", rp(sell ? rates.dlSell : rates.dlBuy)],
          ["BGL", "Blue Gem Lock", "bgl.jpg", rp(sell ? rates.bglSell : rates.bglBuy)],
        ].map(([unit, title, image, price]) => (
          <article key={unit} className={"rate-card " + unit.toLowerCase()}>
            <div className="asset-head">
              <span className="asset-icon">
                <img src={"/world/" + image} alt="" />
              </span>
              <div>
                <div className="asset-name">{title}</div>
                <small>per {unit}</small>
              </div>
            </div>
            <div className="rate-value">{price}</div>
            <a
              className={unit === "DL" ? "btn primary" : "btn"}
              target="_blank"
              rel="noreferrer"
              href={waLink(settings.wa, "Halo ItemGTI, " + action + " " + unit + " (" + price + ")")}
            >
              {action} {unit} →
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
export function Guide({ setSell }: Mode) {
  const { L } = useLang();
  const { index, go, play, handlers, progress } = useSlides(guides.length);
  const g = guides[index];
  return (
    <div className="guide" {...handlers}>
      <div className="guide-top">
        <div>
          <h3>{L("Kenali ItemGTI", "Meet ItemGTI")}</h3>
          <small>{L("Panduan layanan interaktif", "Interactive service guide")}</small>
        </div>
        {play}
      </div>
      <div className="guide-tabs">
        {[L("Kenalan", "Intro"), L("Cara Beli", "Buy"), L("Cara Jual", "Sell"), L("Layanan", "Services")].map(
          (name, i) => (
            <button key={name} className={index === i ? "active" : ""} onClick={() => go(i)}>
              {name}
            </button>
          ),
        )}
      </div>
      <div className="guide-stage">
        {g.photo && (
          <>
            <div className="guide-scene">
              <img className="guide-cloud" src="/world/cloud.webp" alt="" />
              <img className="guide-tree" src="/world/tree.webp" alt="" />
              {["one", "two"].map((k) => (
                <span key={k} className={"guide-gem gem-" + k}>
                  <img src="/world/dl.png" alt="" />
                </span>
              ))}
            </div>
            <img className="stage-img pixel-mascot" src="/world/mascot.png" alt="" />
            <div className="stage-gradient" />
          </>
        )}
        <div className={"guide-content " + (g.photo ? "intro" : "")}>
          <div className="mini-rule" />
          <h3>{L(g.title[0], g.title[1])}</h3>
          <p>{L(g.text[0], g.text[1])}</p>
          {g.steps && (
            <div className="guide-stepgrid">
              {g.steps.map(([icon, id, en]) => (
                <div key={id} className="guide-step">
                  <span className="icon">{icon}</span>
                  {L(id, en)}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="progress">{progress}</div>
      <div className="guide-meta">
        <div>
          <strong>{L(g.label[0], g.label[1])}</strong>
          <span className="tiny">{L(g.desc[0], g.desc[1])}</span>
        </div>
        <a
          className="btn small secondary"
          href={"#" + (g.target === "sell" ? "rate" : g.target)}
          onClick={() => setSell(g.target === "sell")}
        >
          {L("Lihat Detail", "View Details")} →
        </a>
      </div>
    </div>
  );
}
const guides = [
  {
    title: ["Transaksi langsung bersama ItemGTI.", "Trade directly with ItemGTI."],
    text: [
      "Jual beli DL/BGL, akun Growtopia dan layanan lainnya.",
      "Buy and sell DL/BGL, Growtopia accounts and other services.",
    ],
    label: ["Kenalan dengan ItemGTI", "Meet ItemGTI"],
    desc: ["Layanan sejak 2021.", "Serving customers since 2021."],
    target: "tentang",
    photo: true,
  },
  {
    title: ["Beli DL / BGL dalam tiga langkah.", "Buy DL / BGL in three steps."],
    text: [
      "Cek harga, chat tim kami, lalu selesaikan pembayaran untuk menerima pesanan.",
      "Check prices, contact our team, complete payment and receive your order.",
    ],
    label: ["Cara Beli", "How to Buy"],
    desc: ["Mulai dengan memilih DL atau BGL.", "Start by choosing DL or BGL."],
    target: "rate",
    steps: [
      ["＋", "Cek rate", "Check rate"],
      ["↗", "Chat tim", "Contact team"],
      ["✓", "Terima DL", "Receive DL"],
    ],
  },
  {
    title: ["Jual DL / BGL dengan mudah.", "Sell DL / BGL easily."],
    text: [
      "Tentukan nominal, konfirmasi rate dan instruksi transfer dengan tim kami.",
      "Choose the amount, confirm the rate and transfer instructions with our team.",
    ],
    label: ["Cara Jual", "How to Sell"],
    desc: ["Konfirmasi detail transaksi sebelum mengirim.", "Confirm details before sending."],
    target: "sell",
    steps: [
      ["◆", "Pilih nominal", "Set amount"],
      ["↔", "Konfirmasi", "Confirm"],
      ["✓", "Selesai", "Complete"],
    ],
  },
  {
    title: ["Layanan Growtopia yang kamu butuhkan.", "Growtopia services you need."],
    text: [
      "Katalog akun, jasa midman, serta take BGL Donation Box.",
      "Account catalog, midman service and BGL Donation Box take.",
    ],
    label: ["Layanan ItemGTI", "ItemGTI Services"],
    desc: ["Pilih layanan yang sesuai kebutuhanmu.", "Choose the right service for you."],
    target: "katalog",
    steps: [
      ["▣", "Katalog akun", "Accounts"],
      ["↔", "Midman", "Midman"],
      ["◈", "Donation Box", "Donation Box"],
    ],
  },
];
