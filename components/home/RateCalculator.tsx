"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { rp, waLink } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";

export default function RateCalculator({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  const r = settings.rates;
  const [mode, setMode] = useState<"buy" | "sell">("buy");
  const [unit, setUnit] = useState<"DL" | "BGL">("DL");
  const [qty, setQty] = useState<string>("100");

  const unitRate =
    unit === "DL" ? (mode === "buy" ? r.dlBuy : r.dlSell) : mode === "buy" ? r.bglBuy : r.bglSell;
  const q = Number(qty) || 0;
  const total = q * unitRate;

  const rows = [
    { item: "1 Diamond Lock (DL)", buy: rp(r.dlBuy), sell: rp(r.dlSell), status: L("Stok ready", "Ready"), cls: "tag tag-accent" },
    { item: "1 Blue Gem Lock (BGL)", buy: rp(r.bglBuy), sell: rp(r.bglSell), status: L("Stok ready", "Ready"), cls: "tag tag-accent" },
    { item: L("Jasa Midman", "Midman service"), buy: "—", sell: L("Chat untuk rate", "Chat for rate"), status: L("Buka", "Open"), cls: "tag tag-outline" },
    { item: L("Take BGL Donation Box", "BGL Donation Box take"), buy: "—", sell: L("Chat dulu", "Chat first"), status: L("Buka", "Open"), cls: "tag tag-outline" },
  ];

  const calcWa = waLink(
    settings.wa,
    `Halo itemgti, saya mau ${mode === "buy" ? "beli" : "jual"} ${q} ${unit} (${rp(total)})`
  );

  return (
    <section id="rate" style={{ padding: "80px 0 0" }}>
      <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>{L("Rate Hari Ini", "Today's rate")}</h6>
      <h2 style={{ margin: "0 0 26px", letterSpacing: "-.025em", fontSize: 22 }}>
        {L("Rate DL & BGL, update harian.", "DL & BGL rate, updated daily.")}
      </h2>
      <div className="rate-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)", gap: 20, alignItems: "start" }}>
        {/* Tabel rate */}
        <div className="card elev-sm" style={{ padding: "18px 8px 8px" }}>
          <table className="table hidden md:table" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Item</th>
                <th>{L("Kamu Beli", "You buy")}</th>
                <th>{L("Kamu Jual", "You sell")}</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td>{row.item}</td>
                  <td>{row.buy}</td>
                  <td>{row.sell}</td>
                  <td>
                    <span className={row.cls} style={{ whiteSpace: "nowrap" }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile: kartu */}
          <div className="flex md:hidden" style={{ flexDirection: "column", gap: 10, padding: "0 10px 4px" }}>
            {rows.map((row, i) => (
              <div key={i} style={{ padding: "12px 0", borderBottom: "1px solid var(--color-divider)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 7 }}>
                  <span style={{ fontFamily: "var(--font-heading),monospace", fontSize: 14.5 }}>{row.item}</span>
                  <span className={row.cls} style={{ whiteSpace: "nowrap" }}>
                    {row.status}
                  </span>
                </div>
                <div style={{ display: "flex", gap: 22, fontSize: 13 }}>
                  <span>
                    <span className="text-muted">{L("Kamu beli ", "You buy ")}</span>
                    {row.buy}
                  </span>
                  <span>
                    <span className="text-muted">{L("Kamu jual ", "You sell ")}</span>
                    {row.sell}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p style={{ margin: "12px 10px 8px", fontSize: 11.5, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
            {L(
              "Rate bisa berubah kapan saja — konfirmasi dulu via WhatsApp sebelum transfer.",
              "Rate can change any time — confirm on WhatsApp before transferring."
            )}
          </p>
        </div>

        {/* Kalkulator */}
        <div className="card elev-sm" style={{ padding: 18, gap: 13 }}>
          <div className="card-kicker">{L("Kalkulator", "Calculator")}</div>
          <div className="card-title">{L("Hitung dulu sebelum chat", "Count it before you chat")}</div>
          <div className="seg" style={{ width: "100%" }}>
            <button className="seg-opt" data-on={mode === "buy"} onClick={() => setMode("buy")} style={{ flex: 1 }}>
              {L("Saya Beli", "I buy")}
            </button>
            <button className="seg-opt" data-on={mode === "sell"} onClick={() => setMode("sell")} style={{ flex: 1 }}>
              {L("Saya Jual", "I sell")}
            </button>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div className="field" style={{ flex: 1 }}>
              <label>{L("Jumlah", "Amount")}</label>
              <input className="input" type="number" min={0} value={qty} onChange={(e) => setQty(e.target.value)} />
            </div>
            <div className="field" style={{ width: 100 }}>
              <label>{L("Satuan", "Unit")}</label>
              <select className="input" value={unit} onChange={(e) => setUnit(e.target.value as "DL" | "BGL")}>
                <option value="DL">DL</option>
                <option value="BGL">BGL</option>
              </select>
            </div>
          </div>
          <div style={{ paddingTop: 6, borderTop: "1px solid var(--color-divider)" }}>
            <div style={{ fontSize: 11, color: "color-mix(in srgb,var(--color-text) 50%,transparent)" }}>
              {L("Estimasi total", "Estimated total")}
            </div>
            <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 29, letterSpacing: "-.02em", color: "var(--color-accent)" }}>
              {rp(total)}
            </div>
            <div style={{ fontSize: 11, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
              {q} {unit} × {rp(unitRate)}
            </div>
          </div>
          <a className="btn btn-primary btn-block" href={calcWa} target="_blank" rel="noreferrer">
            <img src="/assets/whatsapp.png" alt="" style={{ width: 16, height: 16 }} />
            {L("Order ini via WhatsApp", "Order this on WhatsApp")}
          </a>
        </div>
      </div>
    </section>
  );
}
