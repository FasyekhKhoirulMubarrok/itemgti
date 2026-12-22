"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { rp, num, waLink } from "@/lib/format";
import type { AccountDTO, SettingsDTO } from "@/lib/types";
import Modal from "../Modal";
import Lightbox from "../Lightbox";
import ScrollButtons from "../ScrollButtons";

export default function Catalog({
  accounts,
  settings,
  teaser = false,
}: {
  accounts: AccountDTO[];
  settings: SettingsDTO;
  teaser?: boolean;
}) {
  const { L } = useLang();
  const params = useSearchParams();
  const [query, search] = useState(params.get("q") || ""),
    [filter, select] = useState(teaser ? "Ready" : "All"),
    [sort, order] = useState("default"),
    [active, show] = useState<AccountDTO | undefined>(() =>
      teaser ? undefined : accounts.find((a) => a.code === params.get("akun")),
    ),
    [zoom, enlarge] = useState(false),
    [shared, feedback] = useState("");

  const shown = accounts.filter(
    (a) =>
      (filter === "All" || a.status === filter) &&
      (a.code + " " + a.note).toLowerCase().includes(query.toLowerCase()),
  );
  if (sort !== "default") shown.sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  function price(a: AccountDTO) {
    return settings.rates.dlBuy > 0 ? "≈ " + num(Math.round(a.price / settings.rates.dlBuy)) + " DL" : "";
  }
  function buy(a: AccountDTO) {
    return a.status === "Sold" ? (
      <button className="btn primary" disabled>
        Sold
      </button>
    ) : (
      <a
        className="btn primary"
        href={waLink(settings.wa, "Halo ItemGTI, saya mau beli akun " + a.code + " (" + rp(a.price) + ")")}
        target="_blank"
        rel="noreferrer"
      >
        Order →
      </a>
    );
  }
  function photo(a: AccountDTO) {
    return (
      <>
        <img src={a.photo || "/assets/account-placeholder.jpeg"} alt={a.code} loading="lazy" />
        {!a.photo && <span className="image-note">{L("Foto contoh", "Sample image")}</span>}
      </>
    );
  }
  async function share(a: AccountDTO) {
    const url = location.origin + "/katalog?akun=" + encodeURIComponent(a.code);
    try {
      if (navigator.share) await navigator.share({ title: a.code, url });
      else {
        await navigator.clipboard.writeText(url);
        feedback(L("Tautan disalin", "Link copied"));
      }
    } catch {
      feedback(url);
    }
  }
  return (
    <div className="catalog-panel">
      <div className="toolbar">
        <div className="filters">
          {(teaser ? ["Ready", "Sold", "All"] : ["All", "Ready", "Sold"]).map((k) => (
            <button key={k} onClick={() => select(k)} className={filter === k ? "active" : ""}>
              {k === "All" ? L("Semua", "All") : k}
              {k === "Ready" && " (" + accounts.filter((a) => a.status === "Ready").length + ")"}
            </button>
          ))}
        </div>
        <div className="tools">
          <input
            className="sub-search"
            type="search"
            aria-label="Search accounts"
            placeholder={L("Cari kode akun", "Search code")}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <select className="select" aria-label="Sort" value={sort} onChange={(e) => order(e.target.value)}>
            <option value="default">{L("Rekomendasi", "Recommended")}</option>
            <option value="low">{L("Harga terendah", "Lowest price")}</option>
            <option value="high">{L("Harga tertinggi", "Highest price")}</option>
          </select>
          {teaser && <ScrollButtons id="catalogList" />}
        </div>
      </div>
      <div className={teaser ? "catalog-list" : "catalog-all"} id="catalogList">
        {!shown.length && <p>{L("Akun tidak ditemukan.", "No accounts found.")}</p>}
        {shown.map((a) => (
          <article className="account" key={a.id}>
            <div className="account-img">
              {photo(a)}
              <span className={"pill " + (a.status === "Sold" ? "grey" : "")}>{a.status}</span>
            </div>
            <div className="account-body">
              <h3>{a.code}</h3>
              <ul>
                {a.specs.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
              <div className="account-price">
                <strong>{rp(a.price)}</strong>
                <small>{price(a)}</small>
              </div>
              <div className="account-buttons">
                {buy(a)}
                <button className="btn secondary" onClick={() => show(a)}>
                  {L("Detail", "Details")}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {teaser && (
        <div className="catalog-foot">
          <a className="btn small secondary" href={waLink(settings.wa, "Halo ItemGTI, saya ingin jual akun")}>
            {L("Jual Akun Kamu", "Sell your account")} →
          </a>
        </div>
      )}
      {active && (
        <Modal
          variant="account-dialog"
          title={L("Akun Growtopia", "Growtopia Account") + " · " + active.code}
          close={() => {
            show(undefined);
            feedback("");
            if (!teaser) history.replaceState(null, "", "/katalog");
          }}
        >
          <div className="account-modal-body">
            <div className="account-modal-media">
              <div className="account-photo-frame">
                <button className="account-photo-zoom" disabled={!active.photo} onClick={() => enlarge(true)}>
                  {photo(active)}
                  {active.photo && (
                    <span className="photo-zoom-label">⌕ {L("Perbesar Foto", "Enlarge Photo")}</span>
                  )}
                </button>
              </div>
              {!active.photo && (
                <p className="account-sample-note">{L("Foto contoh ItemGTI", "ItemGTI sample image")}</p>
              )}
              <div className="account-media-actions">
                <button className="btn secondary small" onClick={() => share(active)}>
                  ↗ {L("Bagikan Akun", "Share Account")}
                </button>
                <span role="status">{shared}</span>
              </div>
            </div>
            <div className="account-modal-info">
              <div className="account-price-panel">
                <div className="account-ident">
                  <span className="account-code-label">ID {active.code}</span>
                  <span className="pill">{active.status}</span>
                </div>
                <span className="account-price-label">{L("Harga Akun", "Account Price")}</span>
                <strong className="account-detail-price">{rp(active.price)}</strong>
                <span className="account-dl-price">{price(active)}</span>
              </div>
              <section className="account-detail-panel">
                <h4>{L("Informasi Akun", "Account Information")}</h4>
                <ul className="account-spec-list">
                  {active.specs.map((s, i) => (
                    <li key={i}>
                      <span className="spec-check">✓</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="account-detail-note">
                  <span>{L("Catatan Penjual", "Seller Note")}</span>
                  <p>{active.note}</p>
                </div>
              </section>
              <section className="account-how-panel">
                <h4>{L("Cara Pembelian", "How to Buy")}</h4>
                <ol className="account-buy-steps">
                  {[
                    L("Konfirmasi ketersediaan akun dengan admin.", "Confirm availability with our team."),
                    L("Bayar dengan metode yang disepakati.", "Use the agreed payment method."),
                    L(
                      "Terima data akun setelah pembayaran dikonfirmasi.",
                      "Receive account details after payment is confirmed.",
                    ),
                  ].map((s, i) => (
                    <li key={i}>
                      <span className="account-step-index">{i + 1}</span>
                      <div>
                        <strong>{s}</strong>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
          <div className="account-modal-footer">
            <div className="account-footer-price">
              <small>{active.code}</small>
              <strong>{rp(active.price)}</strong>
            </div>
            <div className="account-footer-buttons">
              <a
                className="btn secondary"
                href={waLink(settings.wa, "Halo ItemGTI, saya ingin bertanya tentang akun " + active.code)}
              >
                {L("Tanya Admin", "Ask Admin")}
              </a>
              {buy(active)}
            </div>
          </div>
          {zoom && active.photo && (
            <Lightbox src={active.photo} title={active.code} close={() => enlarge(false)} />
          )}
        </Modal>
      )}
    </div>
  );
}
