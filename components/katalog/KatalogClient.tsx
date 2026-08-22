"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWa from "@/components/FloatingWa";
import Lightbox from "@/components/Lightbox";
import { useLang } from "@/lib/i18n";
import { num, rp, waLink } from "@/lib/format";
import type { AccountDTO, SettingsDTO } from "@/lib/types";

type Filter = "all" | "ready" | "sold";

export default function KatalogClient({
  settings,
  accounts,
}: {
  settings: SettingsDTO;
  accounts: AccountDTO[];
}) {
  const { L } = useLang();
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [photo, setPhoto] = useState<{ src: string; code: string } | null>(null);

  const shown = useMemo(() => {
    return accounts
      .filter((a) => filter === "all" || a.status.toLowerCase() === filter)
      .filter((a) => !q || (a.code + " " + a.note).toLowerCase().includes(q.toLowerCase()));
  }, [accounts, filter, q]);

  const orderWa = (a: AccountDTO) =>
    waLink(settings.wa, `Halo itemgti, saya minat akun ${a.code} (${rp(a.price)})`);
  const altDl = (a: AccountDTO) => num(Math.round(a.price / settings.rates.dlBuy));

  return (
    <>
      <Navbar settings={settings} />
      <main className="container-x" style={{ paddingBottom: 60 }}>
        <section style={{ padding: "44px 0 0" }}>
          <Link href="/" style={{ fontSize: 12 }}>
            ← {L("Kembali ke halaman utama", "Back to home")}
          </Link>
          <h6 style={{ color: "var(--color-accent)", margin: "16px 0 12px" }}>{L("Katalog Akun", "Account catalogue")}</h6>
          <h1 style={{ fontSize: 34, margin: "0 0 12px", maxWidth: "22ch" }}>{L("Semua akun ready", "All accounts ready")}</h1>
          <p style={{ margin: "0 0 26px", maxWidth: "56ch", fontSize: 15, color: "color-mix(in srgb,var(--color-text) 68%,transparent)" }}>
            {L(
              "Harga bisa less dan bisa tuker tambah. Sebut code akunnya saat chat supaya prosesnya cepat.",
              "Prices can go lower and trade-ins welcome. Mention the account code when you chat to speed things up."
            )}
          </p>

          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 22 }}>
            <div className="seg">
              <button className="seg-opt" data-on={filter === "all"} onClick={() => setFilter("all")}>
                {L("Semua", "All")}
              </button>
              <button className="seg-opt" data-on={filter === "ready"} onClick={() => setFilter("ready")}>
                Ready
              </button>
              <button className="seg-opt" data-on={filter === "sold"} onClick={() => setFilter("sold")}>
                Sold
              </button>
            </div>
            <input
              className="input"
              style={{ width: 210 }}
              placeholder={L("Cari code akun...", "Search account code...")}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <span style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 50%,transparent)" }}>
              {shown.length} {L("akun", "accounts")}
            </span>
          </div>

          {/* Tabel (desktop ≥860px) */}
          <div className="kat-table card elev-sm" style={{ padding: "6px 8px" }}>
            <table className="table" style={{ width: "100%" }}>
              <thead>
                <tr>
                  <th style={{ width: 92 }}>{L("Foto", "Photo")}</th>
                  <th style={{ width: 110 }}>Code</th>
                  <th>{L("Spesifikasi", "Specs")}</th>
                  <th style={{ width: 150 }}>{L("Harga", "Price")}</th>
                  <th style={{ width: 90 }}>Status</th>
                  <th style={{ width: 90 }}></th>
                </tr>
              </thead>
              <tbody>
                {shown.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <Thumb
                        photo={a.photo}
                        code={a.code}
                        w={76}
                        h={52}
                        radius="var(--radius-sm)"
                        openLabel={L("Buka foto", "Open photo")}
                        onOpen={() => a.photo && setPhoto({ src: a.photo, code: a.code })}
                      />
                    </td>
                    <td style={{ fontFamily: "Silkscreen,monospace", fontSize: 15 }}>{a.code}</td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3, fontSize: 12.5, color: "color-mix(in srgb,var(--color-text) 72%,transparent)" }}>
                        {a.specs.map((sp, i) => (
                          <span key={i}>✓ {sp}</span>
                        ))}
                        {a.note && (
                          <span style={{ color: "color-mix(in srgb,var(--color-text) 50%,transparent)" }}>{a.note}</span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 15 }}>{rp(a.price)}</div>
                      <div style={{ fontSize: 10.5, color: "color-mix(in srgb,var(--color-text) 48%,transparent)" }}>
                        {L("atau ", "or ")}
                        {altDl(a)} DL · can less
                      </div>
                    </td>
                    <td>
                      <span className={a.status === "Ready" ? "tag tag-accent" : "tag tag-neutral"} style={{ whiteSpace: "nowrap" }}>
                        {a.status === "Ready" ? "Ready ✅" : "Sold"}
                      </span>
                    </td>
                    <td>
                      {a.status === "Ready" ? (
                        <a className="btn btn-primary" href={orderWa(a)} target="_blank" rel="noreferrer" style={{ padding: "8px 14px" }}>
                          Order
                        </a>
                      ) : (
                        <span style={{ fontSize: 11.5, color: "color-mix(in srgb,var(--color-text) 40%,transparent)" }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Kartu (mobile <860px) */}
          <div className="kat-cards grid-cat">
            {shown.map((a) => (
              <div
                key={a.id}
                className="card elev-sm hover-md"
                style={{ padding: 0, overflow: "hidden", gap: 0 }}
              >
                <div
                  onClick={() => a.photo && setPhoto({ src: a.photo, code: a.code })}
                  style={{ position: "relative", height: 180, cursor: a.photo ? "zoom-in" : "default" }}
                >
                  <span
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "#101a2a",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundImage: `url("${a.photo || "/assets/account-placeholder.jpeg"}")`,
                    }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,#121c2e 4%,transparent 58%)" }} />
                  <div style={{ position: "absolute", left: 12, top: 12 }}>
                    <span className={a.status === "Ready" ? "tag tag-accent" : "tag tag-neutral"}>
                      {a.status === "Ready" ? "Ready ✅" : "Sold"}
                    </span>
                  </div>
                  {a.photo && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        right: 10,
                        top: 10,
                        display: "grid",
                        placeItems: "center",
                        width: 30,
                        height: 30,
                        borderRadius: "var(--radius-sm)",
                        background: "color-mix(in srgb,#05070c 55%,transparent)",
                        color: "#fff",
                        fontSize: 14,
                      }}
                    >
                      ⤢
                    </span>
                  )}
                  <div style={{ position: "absolute", left: 13, bottom: 9, fontFamily: "Silkscreen,monospace", fontSize: 22 }}>{a.code}</div>
                </div>
                <div style={{ padding: "14px 15px 15px", display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12.5, color: "color-mix(in srgb,var(--color-text) 70%,transparent)" }}>
                    {a.specs.map((sp, i) => (
                      <span key={i}>✓ {sp}</span>
                    ))}
                  </div>
                  {a.note && (
                    <div style={{ fontSize: 12.5, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>{a.note}</div>
                  )}
                  <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 10, paddingTop: 10, borderTop: "1px solid var(--color-divider)" }}>
                    <div>
                      <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 19 }}>{rp(a.price)}</div>
                      <div style={{ fontSize: 10.5, color: "color-mix(in srgb,var(--color-text) 48%,transparent)" }}>
                        {L("atau ", "or ")}
                        {altDl(a)} DL · can less
                      </div>
                    </div>
                    {a.status === "Ready" && (
                      <a className="btn btn-primary" href={orderWa(a)} target="_blank" rel="noreferrer" style={{ padding: "8px 14px" }}>
                        Order
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {shown.length === 0 && (
            <p style={{ padding: "34px 0", textAlign: "center", color: "color-mix(in srgb,var(--color-text) 45%,transparent)", fontSize: 13 }}>
              {L("Tidak ada akun yang cocok dengan pencarian itu.", "No accounts match that search.")}
            </p>
          )}
        </section>

        <section style={{ padding: "50px 0 0" }}>
          <div
            style={{
              borderRadius: "var(--radius-md)",
              padding: 26,
              background: "var(--color-surface)",
              boxShadow: "var(--shadow-sm)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              flexWrap: "wrap",
            }}
          >
            <div>
              <div style={{ fontFamily: "Silkscreen,monospace", fontSize: 20, lineHeight: 1.35, textTransform: "uppercase" }}>
                {L("Nggak ada yang cocok?", "Nothing fits?")}
              </div>
              <div style={{ fontSize: 13, color: "color-mix(in srgb,var(--color-text) 55%,transparent)", marginTop: 6 }}>
                {L("Chat aja, kami bantu carikan akun sesuai budget kamu.", "Just chat — we will help find an account that fits your budget.")}
              </div>
            </div>
            <a className="btn btn-primary" href={waLink(settings.wa)} target="_blank" rel="noreferrer" style={{ padding: "12px 22px" }}>
              <img src="/assets/whatsapp.png" alt="" style={{ width: 17, height: 17 }} />
              {L("Chat WhatsApp", "Chat on WhatsApp")}
            </a>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
      <FloatingWa wa={settings.wa} />
      <Lightbox
        src={photo?.src ?? null}
        caption={photo?.code}
        onClose={() => setPhoto(null)}
      />
    </>
  );
}

/** Thumbnail foto akun. Bisa diklik untuk membuka foto besar hanya bila ada
 *  foto asli (bukan placeholder). */
function Thumb({
  photo,
  code,
  w,
  h,
  radius,
  openLabel,
  onOpen,
}: {
  photo: string | null;
  code: string;
  w: number;
  h: number;
  radius: string;
  openLabel: string;
  onOpen: () => void;
}) {
  const openable = !!photo;
  const src = photo || "/assets/account-placeholder.jpeg";
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={!openable}
      aria-label={openable ? `${openLabel} ${code}` : undefined}
      style={{
        position: "relative",
        display: "block",
        width: w,
        height: h,
        padding: 0,
        border: 0,
        borderRadius: radius,
        overflow: "hidden",
        cursor: openable ? "zoom-in" : "default",
        backgroundColor: "#101a2a",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundImage: `url("${src}")`,
      }}
    >
      {openable && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 3,
            bottom: 3,
            display: "grid",
            placeItems: "center",
            width: 18,
            height: 18,
            borderRadius: 3,
            background: "color-mix(in srgb,#05070c 60%,transparent)",
            color: "#fff",
            fontSize: 11,
            lineHeight: 1,
          }}
        >
          ⤢
        </span>
      )}
    </button>
  );
}
