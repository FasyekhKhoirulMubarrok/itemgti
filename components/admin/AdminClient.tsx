"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { rp } from "@/lib/format";
import type {
  AccountDTO,
  FaqDTO,
  HistoryDTO,
  ReviewDTO,
  SettingsDTO,
  TestimonialDTO,
} from "@/lib/types";

type Tab = "umum" | "rate" | "katalog" | "faq" | "bayar" | "media" | "ulasan";
const TABS: { id: Tab; label: string }[] = [
  { id: "umum", label: "Umum & Kontak" },
  { id: "rate", label: "Rate" },
  { id: "katalog", label: "Katalog Akun" },
  { id: "faq", label: "FAQ" },
  { id: "bayar", label: "Pembayaran" },
  { id: "media", label: "Banner & Testi" },
  { id: "ulasan", label: "Ulasan" },
];

type EditAccount = AccountDTO & { _key: string };

async function uploadFile(file: File, type: string): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("type", type);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  if (!res.ok) throw new Error("Upload gagal");
  const json = await res.json();
  return json.path as string;
}

function whenLabel(iso: string): string {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("id-ID", { day: "2-digit", month: "short" }) +
    " " +
    d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
  );
}

export default function AdminClient({
  settings: initSettings,
  accounts: initAccounts,
  faqs: initFaqs,
  testimonials: initTestis,
  history: initHistory,
  reviews: initReviews,
}: {
  settings: SettingsDTO;
  accounts: AccountDTO[];
  faqs: FaqDTO[];
  testimonials: TestimonialDTO[];
  history: HistoryDTO[];
  reviews: ReviewDTO[];
}) {
  const router = useRouter();
  const keyRef = useRef(0);
  const nextKey = () => `k${keyRef.current++}`;

  const [tab, setTab] = useState<Tab>("umum");
  const [settings, setSettings] = useState<SettingsDTO>(initSettings);
  const [paymentsText, setPaymentsText] = useState(initSettings.payments.join("\n"));
  const [accounts, setAccounts] = useState<EditAccount[]>(
    initAccounts.map((a) => ({ ...a, _key: nextKey() }))
  );
  const [faqs, setFaqs] = useState<FaqDTO[]>(initFaqs);
  const [testis, setTestis] = useState<TestimonialDTO[]>(initTestis);
  const [history, setHistory] = useState<HistoryDTO[]>(initHistory);
  const [reviews, setReviews] = useState<ReviewDTO[]>(initReviews);
  const [busyReview, setBusyReview] = useState<number | null>(null);

  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const touch = () => {
    setDirty(true);
    setSaved(false);
  };
  const patchSettings = (p: Partial<SettingsDTO>) => {
    setSettings((s) => ({ ...s, ...p }));
    touch();
  };
  const patchRates = (k: keyof SettingsDTO["rates"], v: number) => {
    setSettings((s) => ({ ...s, rates: { ...s.rates, [k]: v } }));
    touch();
  };

  async function save() {
    setSaving(true);
    const payments = paymentsText.split("\n").map((x) => x.trim()).filter(Boolean);
    const payload = {
      settings: { ...settings, payments },
      accounts: accounts.map((a) => ({
        code: a.code,
        price: a.price,
        status: a.status,
        specs: a.specs,
        note: a.note,
        photo: a.photo,
      })),
      faqs: faqs.map((f) => ({ q: f.q, a: f.a })),
      testimonials: testis.map((t) => ({ image: t.image })),
    };
    try {
      const res = await fetch("/api/admin/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();

      // Prepend riwayat rate secara optimistis bila berubah.
      const diff = rateDiffText(initSettings.rates, settings.rates);
      if (diff) setHistory((h) => [{ at: new Date().toISOString(), what: diff }, ...h].slice(0, 5));

      setDirty(false);
      setSaved(true);
      setSettings((s) => ({ ...s, payments }));
      setPaymentsText(payments.join("\n"));
      setTimeout(() => setSaved(false), 2600);
      router.refresh();
    } catch {
      alert("Gagal menyimpan. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  async function reviewAction(id: number, action: "approve" | "unapprove" | "delete") {
    setBusyReview(id);
    try {
      const res = await fetch("/api/admin/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action }),
      });
      if (!res.ok) throw new Error();
      setReviews((list) =>
        action === "delete"
          ? list.filter((r) => r.id !== id)
          : list.map((r) => (r.id === id ? { ...r, status: action === "approve" ? "approved" : "pending" } : r))
      );
      router.refresh();
    } catch {
      alert("Gagal memproses ulasan. Muat ulang halaman lalu coba lagi.");
    } finally {
      setBusyReview(null);
    }
  }

  const pendingReviews = reviews.filter((r) => r.status === "pending").length;

  const counts: Record<Tab, string> = {
    umum: "",
    rate: "",
    katalog: String(accounts.length),
    faq: String(faqs.length),
    bayar: String(paymentsText.split("\n").filter((x) => x.trim()).length),
    media: String(testis.length),
    ulasan: pendingReviews ? `${pendingReviews} baru` : String(reviews.length),
  };

  const online = settings.status === "online";

  return (
    <div>
      {/* Header sticky */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "color-mix(in srgb,#121c2e 90%,transparent)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--color-divider)",
        }}
      >
        <div style={{ maxWidth: 1360, margin: "0 auto", padding: "11px 26px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 10, marginRight: "auto" }}>
            <img src="/assets/owner.jpeg" alt="" style={{ width: 26, height: 26, borderRadius: 4, objectFit: "cover", objectPosition: "50% 40%" }} />
            <span style={{ fontFamily: "Silkscreen,monospace", fontSize: 13, textTransform: "uppercase" }}>itemgti admin</span>
          </span>
          {dirty && <span style={{ fontSize: 12, color: "var(--color-warning)" }}>Ada perubahan belum disimpan</span>}
          {saved && <span style={{ fontSize: 12, color: "var(--color-online)" }}>Tersimpan ✓</span>}
          <Link className="btn btn-ghost" href="/" target="_blank" style={{ fontSize: 12.5 }}>
            Lihat website ↗
          </Link>
          <button className="btn btn-primary" onClick={save} disabled={saving || !dirty} style={{ padding: "9px 18px" }}>
            {saving ? "Menyimpan…" : "Simpan perubahan"}
          </button>
          <button className="btn btn-secondary" onClick={logout} style={{ padding: "9px 14px" }}>
            Logout
          </button>
        </div>
      </div>

      {/* Shell */}
      <div className="admin-shell" style={{ maxWidth: 1360, margin: "0 auto", padding: "24px 26px 60px", display: "grid", gridTemplateColumns: "216px minmax(0,1fr)", gap: 24, alignItems: "start" }}>
        {/* Sidebar */}
        <div className="admin-side" style={{ position: "sticky", top: 78, display: "flex", flexDirection: "column", gap: 3 }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                textAlign: "left",
                padding: "10px 12px",
                border: 0,
                borderRadius: "var(--radius-sm)",
                cursor: "pointer",
                background: tab === t.id ? "var(--color-accent-900)" : "transparent",
                color: tab === t.id ? "var(--color-accent-200)" : "color-mix(in srgb,var(--color-text) 70%,transparent)",
                fontFamily: "var(--font-heading),monospace",
                fontSize: 13.5,
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <span>{t.label}</span>
              <span style={{ fontSize: 11, opacity: 0.6 }}>{counts[t.id]}</span>
            </button>
          ))}
          <div style={{ height: 1, background: "var(--color-divider)", margin: "10px 0" }} />
          <div style={{ padding: "0 12px" }}>
            <div style={{ fontSize: 11, color: "color-mix(in srgb,var(--color-text) 45%,transparent)", marginBottom: 8 }}>
              5 perubahan rate terakhir
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {history.length === 0 && (
                <div style={{ fontSize: 11.5, color: "color-mix(in srgb,var(--color-text) 40%,transparent)" }}>Belum ada perubahan.</div>
              )}
              {history.map((h, i) => (
                <div key={i} style={{ fontSize: 11.5, lineHeight: 1.35 }}>
                  <div style={{ color: "var(--color-accent-300)" }}>{whenLabel(h.at)}</div>
                  <div style={{ color: "color-mix(in srgb,var(--color-text) 60%,transparent)" }}>{h.what}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {tab === "umum" && (
            <div className="admin-2col" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,340px)", gap: 16, alignItems: "start" }}>
              <div className="card elev-sm" style={{ padding: 22, gap: 14 }}>
                <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Umum &amp; Kontak</h6>
                <div className="seg" style={{ width: "fit-content" }}>
                  <button className="seg-opt" data-on={online} onClick={() => patchSettings({ status: "online" })}>
                    Online
                  </button>
                  <button className="seg-opt" data-on={!online} onClick={() => patchSettings({ status: "offline" })}>
                    Offline
                  </button>
                </div>
                <Field label="Jam operasional">
                  <input className="input" value={settings.hours} onChange={(e) => patchSettings({ hours: e.target.value })} />
                </Field>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <Field label="Nomor WhatsApp (62…)">
                    <input className="input" value={settings.wa} onChange={(e) => patchSettings({ wa: e.target.value.replace(/[^0-9]/g, "") })} />
                  </Field>
                  <Field label="Username Instagram">
                    <input className="input" value={settings.ig} onChange={(e) => patchSettings({ ig: e.target.value.replace(/[@\s]/g, "") })} />
                  </Field>
                </div>
                <Field label="Link saluran WhatsApp">
                  <input className="input" value={settings.chWa} onChange={(e) => patchSettings({ chWa: e.target.value })} />
                </Field>
                <Field label="Link saluran Instagram">
                  <input className="input" value={settings.chIg} onChange={(e) => patchSettings({ chIg: e.target.value })} />
                </Field>
                <Field label="Teks promo / pengumuman di banner">
                  <textarea className="input" rows={2} value={settings.promo} onChange={(e) => patchSettings({ promo: e.target.value })} />
                </Field>
              </div>
              <div className="card elev-sm" style={{ padding: 18, gap: 12 }}>
                <div className="card-kicker">Preview</div>
                <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 11px", borderRadius: "var(--radius-sm)", border: "1px solid var(--color-divider)", width: "fit-content" }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: online ? "var(--color-online)" : "var(--color-neutral-600)" }} />
                  <span style={{ fontFamily: "var(--font-heading),monospace", fontSize: 11.5, color: online ? "var(--color-online)" : "var(--color-neutral-500)" }}>
                    {online ? "Online" : "Offline"}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 60%,transparent)" }}>Buka {settings.hours}</div>
                <div style={{ height: 1, background: "var(--color-divider)" }} />
                <a href={"https://wa.me/" + settings.wa} target="_blank" rel="noreferrer" style={{ fontSize: 12 }}>
                  https://wa.me/{settings.wa}
                </a>
                <a href={"https://instagram.com/" + settings.ig} target="_blank" rel="noreferrer" style={{ fontSize: 12 }}>
                  https://instagram.com/{settings.ig}
                </a>
                <div style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 60%,transparent)" }}>{settings.promo}</div>
              </div>
            </div>
          )}

          {tab === "rate" && (
            <div className="admin-2col" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,340px)", gap: 16, alignItems: "start" }}>
              <div className="card elev-sm" style={{ padding: 22, gap: 14 }}>
                <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Rate DL &amp; BGL</h6>
                <div style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>Harga per 1 unit, dalam Rupiah.</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <Field label="DL — kamu beli (kami jual)">
                    <input className="input" type="number" value={settings.rates.dlBuy} onChange={(e) => patchRates("dlBuy", Number(e.target.value) || 0)} />
                  </Field>
                  <Field label="DL — kamu jual (kami beli)">
                    <input className="input" type="number" value={settings.rates.dlSell} onChange={(e) => patchRates("dlSell", Number(e.target.value) || 0)} />
                  </Field>
                  <Field label="BGL — kamu beli">
                    <input className="input" type="number" value={settings.rates.bglBuy} onChange={(e) => patchRates("bglBuy", Number(e.target.value) || 0)} />
                  </Field>
                  <Field label="BGL — kamu jual">
                    <input className="input" type="number" value={settings.rates.bglSell} onChange={(e) => patchRates("bglSell", Number(e.target.value) || 0)} />
                  </Field>
                </div>
              </div>
              <div className="card elev-sm" style={{ padding: 18, gap: 12 }}>
                <div className="card-kicker">Preview</div>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Beli</th>
                      <th>Jual</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1 DL</td>
                      <td>{rp(settings.rates.dlBuy)}</td>
                      <td>{rp(settings.rates.dlSell)}</td>
                    </tr>
                    <tr>
                      <td>1 BGL</td>
                      <td>{rp(settings.rates.bglBuy)}</td>
                      <td>{rp(settings.rates.bglSell)}</td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ fontSize: 11.5, color: "color-mix(in srgb,var(--color-text) 50%,transparent)" }}>
                  100 DL = {rp(settings.rates.dlBuy * 100)}
                </div>
              </div>
            </div>
          )}

          {tab === "katalog" && (
            <div className="card elev-sm" style={{ padding: "18px 18px 10px", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap", padding: "0 4px" }}>
                <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Katalog Akun</h6>
                <button
                  className="btn btn-secondary"
                  style={{ padding: "8px 14px" }}
                  onClick={() => {
                    setAccounts((a) => [
                      ...a,
                      {
                        id: -Date.now(),
                        _key: nextKey(),
                        code: "A" + Math.floor(7000 + Math.random() * 999),
                        price: 100000,
                        status: "Ready",
                        specs: ["Login Growtopia Legacy", "Ready Change Email", "Ready Change Name"],
                        note: "",
                        photo: null,
                      },
                    ]);
                    touch();
                  }}
                >
                  + Tambah akun
                </button>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table className="table" style={{ minWidth: 820 }}>
                  <thead>
                    <tr>
                      <th style={{ width: 92 }}>Foto</th>
                      <th style={{ width: 120 }}>Code</th>
                      <th style={{ width: 130 }}>Harga (Rp)</th>
                      <th style={{ width: 118 }}>Status</th>
                      <th>Spesifikasi</th>
                      <th>Catatan</th>
                      <th style={{ width: 56 }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {accounts.map((a, idx) => {
                      const upd = (p: Partial<EditAccount>) => {
                        setAccounts((list) => list.map((x, j) => (j === idx ? { ...x, ...p } : x)));
                        touch();
                      };
                      return (
                        <tr key={a._key}>
                          <td>
                            <label style={{ display: "flex", flexDirection: "column", gap: 5, cursor: "pointer" }}>
                              <span
                                style={{
                                  display: "block",
                                  width: 76,
                                  height: 50,
                                  borderRadius: "var(--radius-sm)",
                                  backgroundColor: "#0f1a2b",
                                  backgroundSize: "cover",
                                  backgroundPosition: "center",
                                  backgroundImage: `url("${a.photo || "/assets/account-placeholder.jpeg"}")`,
                                }}
                              />
                              <span style={{ fontSize: 10.5, color: "var(--color-accent-300)" }}>{a.photo ? "Ganti foto" : "Pilih foto"}</span>
                              <input
                                type="file"
                                accept="image/*"
                                style={{ display: "none" }}
                                onChange={async (e) => {
                                  const f = e.target.files?.[0];
                                  if (f) upd({ photo: await uploadFile(f, "account") });
                                }}
                              />
                            </label>
                          </td>
                          <td>
                            <input className="input" value={a.code} onChange={(e) => upd({ code: e.target.value })} style={{ padding: "7px 9px", fontFamily: "Silkscreen,monospace", fontSize: 14 }} />
                          </td>
                          <td>
                            <input className="input" type="number" value={a.price} onChange={(e) => upd({ price: Number(e.target.value) || 0 })} style={{ padding: "7px 9px" }} />
                          </td>
                          <td>
                            <select className="input" value={a.status} onChange={(e) => upd({ status: e.target.value as "Ready" | "Sold" })} style={{ padding: "7px 9px" }}>
                              <option value="Ready">Ready</option>
                              <option value="Sold">Sold</option>
                            </select>
                          </td>
                          <td>
                            <textarea
                              className="input"
                              rows={3}
                              value={a.specs.join("\n")}
                              onChange={(e) => upd({ specs: e.target.value.split("\n") })}
                              style={{ minWidth: 190, padding: "7px 9px", fontSize: 12.5 }}
                            />
                          </td>
                          <td>
                            <textarea className="input" rows={3} value={a.note} onChange={(e) => upd({ note: e.target.value })} style={{ minWidth: 170, padding: "7px 9px", fontSize: 12.5 }} />
                          </td>
                          <td>
                            <button
                              className="btn btn-ghost"
                              style={{ color: "var(--color-danger)", padding: "7px 9px", fontSize: 12 }}
                              onClick={() => {
                                setAccounts((list) => list.filter((_, j) => j !== idx));
                                touch();
                              }}
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div style={{ padding: "2px 4px 8px", fontSize: 11.5, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
                Klik kotak foto untuk mengganti gambar. Spesifikasi: satu baris satu poin.
              </div>
            </div>
          )}

          {tab === "faq" && (
            <div className="card elev-sm" style={{ padding: 22, gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
                <h6 style={{ color: "var(--color-accent)", margin: 0 }}>FAQ</h6>
                <button
                  className="btn btn-secondary"
                  style={{ padding: "8px 14px" }}
                  onClick={() => {
                    setFaqs((f) => [...f, { id: -Date.now(), q: "Pertanyaan baru", a: "Jawabannya." }]);
                    touch();
                  }}
                >
                  + Tambah pertanyaan
                </button>
              </div>
              {faqs.map((f, idx) => {
                const upd = (p: Partial<FaqDTO>) => {
                  setFaqs((list) => list.map((x, j) => (j === idx ? { ...x, ...p } : x)));
                  touch();
                };
                return (
                  <div key={f.id} style={{ padding: 16, borderRadius: "var(--radius-sm)", background: "color-mix(in srgb,var(--color-text) 4%,transparent)", display: "flex", flexDirection: "column", gap: 11 }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
                      <Field label="Pertanyaan" style={{ flex: 1 }}>
                        <input className="input" value={f.q} onChange={(e) => upd({ q: e.target.value })} />
                      </Field>
                      <button
                        className="btn btn-ghost"
                        style={{ color: "var(--color-danger)", padding: "8px 12px" }}
                        onClick={() => {
                          setFaqs((list) => list.filter((_, j) => j !== idx));
                          touch();
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                    <Field label="Jawaban">
                      <textarea className="input" rows={3} value={f.a} onChange={(e) => upd({ a: e.target.value })} />
                    </Field>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "bayar" && (
            <div className="admin-2col" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,340px)", gap: 16, alignItems: "start" }}>
              <div className="card elev-sm" style={{ padding: 22, gap: 14 }}>
                <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Metode Pembayaran</h6>
                <Field label="Satu metode per baris">
                  <textarea
                    className="input"
                    rows={10}
                    value={paymentsText}
                    onChange={(e) => {
                      setPaymentsText(e.target.value);
                      touch();
                    }}
                  />
                </Field>
              </div>
              <div className="card elev-sm" style={{ padding: 18, gap: 12 }}>
                <div className="card-kicker">Preview</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {paymentsText
                    .split("\n")
                    .map((x) => x.trim())
                    .filter(Boolean)
                    .map((p, i) => (
                      <span key={i} className="tag tag-neutral" style={{ whiteSpace: "nowrap" }}>
                        {p}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          )}

          {tab === "media" && (
            <div className="card elev-sm" style={{ padding: 22, gap: 14 }}>
              <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Banner &amp; Testimoni</h6>
              <div style={{ fontSize: 12.5, color: "color-mix(in srgb,var(--color-text) 60%,transparent)", lineHeight: 1.55 }}>
                Upload di sini langsung tampil di website. Gambar dikecilkan otomatis di server.
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 13.5 }}>Banner promo (5 slot)</div>
                {settings.banners.map((src, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", padding: 11, borderRadius: "var(--radius-sm)", background: "color-mix(in srgb,var(--color-text) 4%,transparent)" }}>
                    <span style={{ fontSize: 12, width: 58, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>Slot {i + 1}</span>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ fontSize: 12 }}
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const path = await uploadFile(f, "banner");
                        const banners = settings.banners.slice();
                        banners[i] = path;
                        patchSettings({ banners });
                      }}
                    />
                    {src && (
                      <>
                        <span style={{ width: 120, height: 54, borderRadius: "var(--radius-sm)", backgroundColor: "#0f1a2b", backgroundSize: "cover", backgroundPosition: "center", backgroundImage: `url("${src}")` }} />
                        <button
                          className="btn btn-ghost"
                          style={{ color: "var(--color-danger)", padding: "6px 10px", fontSize: 12 }}
                          onClick={() => {
                            const banners = settings.banners.slice();
                            banners[i] = "";
                            patchSettings({ banners });
                          }}
                        >
                          Hapus
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ height: 1, background: "var(--color-divider)" }} />

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
                <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 13.5 }}>Screenshot testimoni</div>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  style={{ fontSize: 12 }}
                  onChange={async (e) => {
                    const files = Array.from(e.target.files || []);
                    if (!files.length) return;
                    const added: TestimonialDTO[] = [];
                    for (const f of files) {
                      const path = await uploadFile(f, "testi");
                      added.push({ id: -Date.now() - added.length, image: path });
                    }
                    setTestis((t) => [...t, ...added]);
                    touch();
                  }}
                />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {testis.length === 0 && (
                  <div style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
                    Belum ada screenshot — website memakai contoh sementara.
                  </div>
                )}
                {testis.map((t, idx) => (
                  <div key={t.id} style={{ position: "relative" }}>
                    <span style={{ display: "block", width: 96, height: 130, borderRadius: "var(--radius-sm)", backgroundColor: "#0f1a2b", backgroundSize: "cover", backgroundPosition: "top center", backgroundImage: `url("${t.image}")` }} />
                    <button
                      onClick={() => {
                        setTestis((list) => list.filter((_, j) => j !== idx));
                        touch();
                      }}
                      style={{ position: "absolute", right: 4, top: 4, border: 0, borderRadius: 3, background: "#0b1020", color: "var(--color-danger)", cursor: "pointer", fontSize: 11, padding: "3px 6px" }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "ulasan" && (
            <div className="card elev-sm" style={{ padding: 22, gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
                <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Ulasan Pengunjung</h6>
                <span style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>
                  {pendingReviews} menunggu · {reviews.length - pendingReviews} tampil
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: "color-mix(in srgb,var(--color-text) 60%,transparent)", lineHeight: 1.55 }}>
                Ulasan baru dari pengunjung masuk sebagai <b>Pending</b> dan belum tampil di website. Klik
                <b> Approve</b> agar tampil, atau <b>Hapus</b> untuk membuang. Perubahan di sini langsung tersimpan
                (tidak perlu tombol &ldquo;Simpan perubahan&rdquo;).
              </div>

              {reviews.length === 0 && (
                <div style={{ fontSize: 12.5, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
                  Belum ada ulasan masuk.
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {reviews.map((r) => {
                  const pending = r.status === "pending";
                  const busy = busyReview === r.id;
                  return (
                    <div
                      key={r.id}
                      style={{
                        padding: 14,
                        borderRadius: "var(--radius-sm)",
                        background: "color-mix(in srgb,var(--color-text) 4%,transparent)",
                        border: pending ? "1px solid color-mix(in srgb,var(--color-warning) 45%,transparent)" : "1px solid transparent",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "var(--font-heading),monospace", fontSize: 13 }}>{r.name}</span>
                        <span style={{ color: "var(--color-accent)", fontSize: 12, letterSpacing: ".12em" }}>
                          {"★".repeat(r.rating)}
                          <span style={{ color: "color-mix(in srgb,var(--color-text) 22%,transparent)" }}>{"★".repeat(5 - r.rating)}</span>
                        </span>
                        {r.service && <span className="tag tag-neutral" style={{ fontSize: 10 }}>{r.service}</span>}
                        <span
                          className={pending ? "tag" : "tag tag-accent"}
                          style={{
                            fontSize: 10,
                            marginLeft: "auto",
                            ...(pending
                              ? { background: "color-mix(in srgb,var(--color-warning) 18%,transparent)", color: "var(--color-warning)" }
                              : {}),
                          }}
                        >
                          {pending ? "Pending" : "Tampil"}
                        </span>
                      </div>
                      <div style={{ fontSize: 13, lineHeight: 1.55, color: "color-mix(in srgb,var(--color-text) 82%,transparent)" }}>
                        {r.comment}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 11, color: "color-mix(in srgb,var(--color-text) 45%,transparent)", marginRight: "auto" }}>
                          {whenLabel(r.createdAt)}
                        </span>
                        {pending ? (
                          <button className="btn btn-primary" style={{ padding: "7px 14px" }} disabled={busy} onClick={() => reviewAction(r.id, "approve")}>
                            {busy ? "…" : "Approve"}
                          </button>
                        ) : (
                          <button className="btn btn-secondary" style={{ padding: "7px 14px" }} disabled={busy} onClick={() => reviewAction(r.id, "unapprove")}>
                            {busy ? "…" : "Sembunyikan"}
                          </button>
                        )}
                        <button
                          className="btn btn-ghost"
                          style={{ color: "var(--color-danger)", padding: "7px 12px" }}
                          disabled={busy}
                          onClick={() => {
                            if (confirm("Hapus ulasan ini permanen?")) reviewAction(r.id, "delete");
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function rateDiffText(
  prev: SettingsDTO["rates"],
  next: SettingsDTO["rates"]
): string | null {
  const bits: string[] = [];
  if (prev.dlBuy !== next.dlBuy) bits.push(`DL beli ${prev.dlBuy} → ${next.dlBuy}`);
  if (prev.dlSell !== next.dlSell) bits.push(`DL jual ${prev.dlSell} → ${next.dlSell}`);
  if (prev.bglBuy !== next.bglBuy) bits.push(`BGL beli ${prev.bglBuy} → ${next.bglBuy}`);
  if (prev.bglSell !== next.bglSell) bits.push(`BGL jual ${prev.bglSell} → ${next.bglSell}`);
  return bits.length ? bits.join(" · ") : null;
}

function Field({
  label,
  children,
  style,
}: {
  label: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className="field" style={style}>
      <label>{label}</label>
      {children}
    </div>
  );
}
