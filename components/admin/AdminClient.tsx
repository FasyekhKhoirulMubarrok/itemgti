"use client";

import { useRef, useState } from "react";
import StoreStatus from "../StoreStatus";
import Modal from "../Modal";
import { schedule } from "@/lib/hours";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { rp } from "@/lib/format";
import type { AccountDTO, FaqDTO, HistoryDTO, ReviewDTO, SettingsDTO, TestimonialDTO } from "@/lib/types";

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
  const savedRates = useRef(initSettings.rates);
  const keyRef = useRef(0);
  const nextKey = () => `k${keyRef.current++}`;

  const [tab, setTab] = useState<Tab>("umum");
  const [settings, setSettings] = useState<SettingsDTO>(initSettings);
  const [paymentsText, setPaymentsText] = useState(initSettings.payments.join("\n"));
  const [accounts, setAccounts] = useState<EditAccount[]>(initAccounts.map((a) => ({ ...a, _key: String(a.id) })));
  const [faqs, setFaqs] = useState<FaqDTO[]>(initFaqs);
  const [testis, setTestis] = useState<TestimonialDTO[]>(initTestis);
  const [history, setHistory] = useState<HistoryDTO[]>(initHistory);
  const [reviews, setReviews] = useState<ReviewDTO[]>(initReviews);
  const [busyReview, setBusyReview] = useState<number | null>(null);

  const [menu, setMenu] = useState(false),
    [query, search] = useState(""),
    [filter, select] = useState(""),
    [reviewFilter, filterReview] = useState(""),
    [editor, edit] = useState<EditAccount>(),
    [uploading, upload] = useState(false);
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
    if (saving || uploading) return;
    if (!schedule(settings.hours)) return alert("Gunakan format 07.00–02.00 WIB");
    if (
      accounts.some((a) => !a.code.trim() || !Number.isInteger(a.price) || a.price < 0) ||
      new Set(accounts.map((a) => a.code.trim())).size !== accounts.length
    )
      return alert("Kode akun harus unik dan harga valid.");
    if (Object.values(settings.rates).some((n) => !Number.isSafeInteger(n) || n < 0 || n > 2147483647))
      return alert("Rate harus berupa angka bulat positif atau nol.");
    setSaving(true);
    const payments = paymentsText
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean);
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
      if (!res.ok) throw new Error((await res.json()).error);

      // Prepend riwayat rate secara optimistis bila berubah.
      const diff = rateDiffText(savedRates.current, settings.rates);
      savedRates.current = settings.rates;
      if (diff) setHistory((h) => [{ at: new Date().toISOString(), what: diff }, ...h].slice(0, 5));

      setDirty(false);
      setSaved(true);
      setSettings((s) => ({ ...s, payments }));
      setPaymentsText(payments.join("\n"));
      setTimeout(() => setSaved(false), 2600);
      router.refresh();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Gagal menyimpan. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    if (dirty && !confirm("Keluar tanpa menyimpan?")) return;
    try {
      const res = await fetch("/api/admin/logout", { method: "POST" });
      if (!res.ok) throw Error();
    } catch {
      return alert("Gagal keluar.");
    }
    router.refresh();
  }

  async function reviewAction(id: number, action: "approve" | "unapprove" | "delete") {
    if (busyReview !== null) return;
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
          : list.map((r) => (r.id === id ? { ...r, status: action === "approve" ? "approved" : "pending" } : r)),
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

  async function transfer(files: File[], type: string) {
    upload(true);
    const paths: string[] = [];
    try {
      for (const file of files) paths.push(await uploadFile(file, type));
    } catch {
      alert("Upload gagal. Periksa gambar dan ukuran maksimal 15 MB.");
    } finally {
      upload(false);
    }
    return paths;
  }
  const title = TABS.find((t) => t.id === tab)?.label;
  return (
    <div className="dashboard">
      <header className="topbar">
        <button
          className="btn ghost mobile-menu"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          ☰
        </button>
        <div className="brand">
          <img src="/world/owner.webp" alt="" />
          <div>
            <strong>
              ITEM<span>GTI</span>
            </strong>
            <small>Admin dashboard</small>
          </div>
        </div>
        <div className="top-actions">
          <span className="status-text" role="status">
            {uploading ? "Mengunggah…" : dirty ? "Belum disimpan" : saved ? "Tersimpan ✓" : "Belum ada perubahan"}
          </span>
          <Link className="btn ghost website" href="/" target="_blank" rel="noreferrer">
            Lihat website ↗
          </Link>
          <button className="btn primary" disabled={!dirty || saving || uploading} onClick={save}>
            {saving ? "Menyimpan…" : "Simpan perubahan"}
          </button>
          <button className="btn ghost" disabled={saving || uploading} onClick={logout}>
            Keluar
          </button>
        </div>
      </header>
      <div className="shell">
        <aside className={"sidebar " + (menu ? "expanded" : "")}>
          <p className="side-head">Panel pengelolaan</p>
          <nav className="navlist">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                className={"navitem " + (tab === t.id ? "current" : "")}
                onClick={() => {
                  setTab(t.id);
                  setMenu(false);
                }}
              >
                <span className="nav-icon">{["⚙", "◆", "▣", "?", "▤", "▧", "★"][i]}</span>
                {t.label}
                <small>{counts[t.id]}</small>
              </button>
            ))}
          </nav>
          <div className="side-history">
            <h3>Riwayat rate</h3>
            {history.map((h, i) => (
              <p key={i}>
                {whenLabel(h.at)}
                <br />
                {h.what}
              </p>
            ))}
          </div>
        </aside>
        <main className="content">
          <div className="crumb">ItemGTI Admin / {title}</div>
          <div className="page-heading">
            <div>
              <h1>{title}</h1>
              {tab === "umum" && <p>Kelola status, jam operasional dan jalur komunikasi.</p>}
            </div>
            <StoreStatus settings={settings} />
          </div>
          <section className="overview">
            {[
              ["◆", "Rate DL beli", rp(settings.rates.dlBuy)],
              ["▣", "Akun ready", accounts.filter((a) => a.status === "Ready").length + " / " + accounts.length],
              ["★", "Ulasan menunggu", pendingReviews],
            ].map(([icon, name, value]) => (
              <div className="metric" key={name}>
                <span className="metric-icon">{icon}</span>
                <div>
                  <small>{name}</small>
                  <strong>{value}</strong>
                </div>
              </div>
            ))}
          </section>
          <fieldset disabled={saving || uploading} className="view">
            {tab === "umum" && (
              <div
                className="admin-2col"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) minmax(0,340px)",
                  gap: 16,
                  alignItems: "start",
                }}
              >
                <div className="panel card" style={{ padding: 22, gap: 14 }}>
                  <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Pengaturan toko</h6>
                  <div className="seg" style={{ width: "fit-content" }}>
                    <button className={online ? "active" : ""} onClick={() => patchSettings({ status: "online" })}>
                      Online
                    </button>
                    <button
                      className={!online ? "active" : ""}
                      onClick={() => patchSettings({ status: "offline" })}
                    >
                      Offline
                    </button>
                  </div>
                  <Field label="Jam operasional">
                    <input
                      className="input"
                      value={settings.hours}
                      onChange={(e) => patchSettings({ hours: e.target.value })}
                    />
                  </Field>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <Field label="Nomor WhatsApp (62…)">
                      <input
                        className="input"
                        value={settings.wa}
                        onChange={(e) => patchSettings({ wa: e.target.value.replace(/[^0-9]/g, "") })}
                      />
                    </Field>
                    <Field label="Username Instagram">
                      <input
                        className="input"
                        value={settings.ig}
                        onChange={(e) => patchSettings({ ig: e.target.value.replace(/[@\s]/g, "") })}
                      />
                    </Field>
                  </div>
                  <Field label="Link saluran WhatsApp">
                    <input
                      className="input"
                      value={settings.chWa}
                      onChange={(e) => patchSettings({ chWa: e.target.value })}
                    />
                  </Field>
                  <Field label="Link saluran Instagram">
                    <input
                      className="input"
                      value={settings.chIg}
                      onChange={(e) => patchSettings({ chIg: e.target.value })}
                    />
                  </Field>
                  <Field label="Teks promo / pengumuman di banner">
                    <textarea
                      className="input"
                      rows={2}
                      value={settings.promo}
                      onChange={(e) => patchSettings({ promo: e.target.value })}
                    />
                  </Field>
                </div>
                <div className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Preview informasi</h2>
                      <p>Tampilan ringkas berdasarkan pengaturan di sebelah kiri.</p>
                    </div>
                  </div>
                  <div className="panel-body">
                    <div className="contact-preview">
                      <div className="preview-top">ITEMGTI STORE</div>
                      <div className="preview-body">
                        <div className="preview-hero">
                          <img src="/world/owner.webp" alt="" />
                          <div>
                            <strong>ItemGTI</strong>
                            <StoreStatus settings={settings} />
                          </div>
                        </div>
                        {[
                          ["WhatsApp", settings.wa, "https://wa.me/" + settings.wa],
                          ["Instagram", "@" + settings.ig, "https://instagram.com/" + settings.ig],
                          ["Saluran WA", "WhatsApp", settings.chWa],
                          ["Saluran IG", "Instagram", settings.chIg],
                        ].map(([name, label, url]) => (
                          <div key={name} className="preview-line">
                            <span>{name}</span>
                            <a href={url} target="_blank" rel="noreferrer">
                              {label} ↗
                            </a>
                          </div>
                        ))}
                        <div className="preview-promo">{settings.promo}</div>
                      </div>
                      <div className="mini-world">
                        <img src="/world/mascot.png" alt="" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "rate" && (
              <div
                className="admin-2col"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) minmax(0,340px)",
                  gap: 16,
                  alignItems: "start",
                }}
              >
                <div className="panel card" style={{ padding: 22, gap: 14 }}>
                  <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Rate DL &amp; BGL</h6>
                  <div style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>
                    Harga per 1 unit, dalam Rupiah.
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <Field label="DL — kamu beli (kami jual)">
                      <input
                        className="input"
                        type="number"
                        min={0}
                        value={settings.rates.dlBuy}
                        onChange={(e) => patchRates("dlBuy", Number(e.target.value) || 0)}
                      />
                    </Field>
                    <Field label="DL — kamu jual (kami beli)">
                      <input
                        className="input"
                        type="number"
                        min={0}
                        value={settings.rates.dlSell}
                        onChange={(e) => patchRates("dlSell", Number(e.target.value) || 0)}
                      />
                    </Field>
                    <Field label="BGL — kamu beli">
                      <input
                        className="input"
                        type="number"
                        min={0}
                        value={settings.rates.bglBuy}
                        onChange={(e) => patchRates("bglBuy", Number(e.target.value) || 0)}
                      />
                    </Field>
                    <Field label="BGL — kamu jual">
                      <input
                        className="input"
                        type="number"
                        min={0}
                        value={settings.rates.bglSell}
                        onChange={(e) => patchRates("bglSell", Number(e.target.value) || 0)}
                      />
                    </Field>
                  </div>
                </div>
                <div className="panel card" style={{ padding: 18, gap: 12 }}>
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
              <div className="panel">
                <div className="panel-head">
                  <h2>Katalog Akun</h2>
                  <button
                    className="btn primary"
                    onClick={() =>
                      edit({
                        id: -Date.now(),
                        _key: nextKey(),
                        code: "",
                        price: 0,
                        status: "Ready",
                        specs: [],
                        note: "",
                        photo: null,
                      })
                    }
                  >
                    + Tambah akun
                  </button>
                </div>
                <div className="panel-body">
                  <div className="table-toolbar">
                    <input
                      className="search-input"
                      type="search"
                      aria-label="Cari kode akun"
                      placeholder="Cari kode akun"
                      value={query}
                      onChange={(e) => search(e.target.value)}
                    />
                    <div className="seg">
                      {["", "Ready", "Sold"].map((k) => (
                        <button className={filter === k ? "active" : ""} key={k} onClick={() => select(k)}>
                          {k || "Semua"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Foto</th>
                          <th>Kode</th>
                          <th>Harga</th>
                          <th>Status</th>
                          <th>Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {accounts
                          .filter(
                            (a) =>
                              (!filter || a.status === filter) &&
                              a.code.toLowerCase().includes(query.toLowerCase()),
                          )
                          .map((a) => (
                            <tr key={a._key}>
                              <td>{a.photo ? <img src={a.photo} alt="" width={60} /> : "—"}</td>
                              <td>{a.code}</td>
                              <td>{rp(a.price)}</td>
                              <td>{a.status}</td>
                              <td>
                                <button className="btn small" onClick={() => edit(a)}>
                                  Edit
                                </button>{" "}
                                <button
                                  className="btn danger small"
                                  onClick={() => {
                                    if (confirm("Hapus " + a.code + "?")) {
                                      setAccounts(accounts.filter((x) => x._key !== a._key));
                                      touch();
                                    }
                                  }}
                                >
                                  Hapus
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
            {editor && (
              <Modal title={editor.code || "Tambah akun"} close={() => edit(undefined)}>
                <form
                  className="dialog-body"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (
                      accounts.some((a) => a._key !== editor._key && a.code.trim() === editor.code.trim()) ||
                      !editor.code.trim()
                    )
                      return alert("Kode akun wajib unik");
                    const updated = {
                      ...editor,
                      code: editor.code.trim(),
                      specs: editor.specs.map((x) => x.trim()).filter(Boolean),
                    };
                    setAccounts(
                      accounts.some((a) => a._key === editor._key)
                        ? accounts.map((a) => (a._key === editor._key ? updated : a))
                        : [...accounts, updated],
                    );
                    touch();
                    edit(undefined);
                  }}
                >
                  <label className="field">
                    Kode
                    <input
                      required
                      value={editor.code}
                      onChange={(e) => edit({ ...editor, code: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    Harga
                    <input
                      type="number"
                      min={0}
                      required
                      value={editor.price}
                      onChange={(e) => edit({ ...editor, price: Number(e.target.value) })}
                    />
                  </label>
                  <label className="field">
                    Status
                    <select
                      value={editor.status}
                      onChange={(e) => edit({ ...editor, status: e.target.value as AccountDTO["status"] })}
                    >
                      <option>Ready</option>
                      <option>Sold</option>
                    </select>
                  </label>
                  <label className="field">
                    Spesifikasi per baris
                    <textarea
                      value={editor.specs.join("\n")}
                      onChange={(e) => edit({ ...editor, specs: e.target.value.split("\n") })}
                    />
                  </label>
                  <label className="field">
                    Catatan
                    <textarea value={editor.note} onChange={(e) => edit({ ...editor, note: e.target.value })} />
                  </label>
                  <label className="field">
                    Foto
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const [photo] = await transfer([file], "account");
                          if (photo) edit((prev) => prev && { ...prev, photo });
                        }
                      }}
                    />
                  </label>
                  {editor.photo && (
                    <>
                      <img src={editor.photo} alt="Preview" width={160} />
                      <button
                        type="button"
                        className="btn danger"
                        onClick={() => {
                          if (confirm("Hapus foto?")) edit({ ...editor, photo: null });
                        }}
                      >
                        Hapus foto
                      </button>
                    </>
                  )}
                  <button className="btn primary" disabled={uploading}>
                    Terapkan
                  </button>
                </form>
              </Modal>
            )}
            {tab === "faq" && (
              <div className="panel card" style={{ padding: 22, gap: 14 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <h6 style={{ color: "var(--color-accent)", margin: 0 }}>FAQ</h6>
                  <button
                    className="btn secondary"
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
                    <div
                      key={f.id}
                      style={{
                        padding: 16,
                        borderRadius: "var(--radius-sm)",
                        background: "color-mix(in srgb,var(--color-text) 4%,transparent)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 11,
                      }}
                    >
                      <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
                        <Field label="Pertanyaan" style={{ flex: 1 }}>
                          <input className="input" value={f.q} onChange={(e) => upd({ q: e.target.value })} />
                        </Field>
                        <button
                          className="btn ghost"
                          style={{ color: "var(--color-danger)", padding: "8px 12px" }}
                          onClick={() => {
                            if (!confirm("Hapus FAQ?")) return;
                            setFaqs((list) => list.filter((_, j) => j !== idx));
                            touch();
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                      <Field label="Jawaban">
                        <textarea
                          className="input"
                          rows={3}
                          value={f.a}
                          onChange={(e) => upd({ a: e.target.value })}
                        />
                      </Field>
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "bayar" && (
              <div
                className="admin-2col"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) minmax(0,340px)",
                  gap: 16,
                  alignItems: "start",
                }}
              >
                <div className="panel card" style={{ padding: 22, gap: 14 }}>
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
                <div className="panel card" style={{ padding: 18, gap: 12 }}>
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
              <div className="panel card" style={{ padding: 22, gap: 14 }}>
                <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Banner &amp; Testimoni</h6>
                <div
                  style={{
                    fontSize: 12.5,
                    color: "color-mix(in srgb,var(--color-text) 60%,transparent)",
                    lineHeight: 1.55,
                  }}
                >
                  Media tampil setelah perubahan disimpan. Gambar dikecilkan otomatis di server.
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                  <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 13.5 }}>
                    Banner promo (5 slot)
                  </div>
                  {settings.banners.map((src, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        flexWrap: "wrap",
                        padding: 11,
                        borderRadius: "var(--radius-sm)",
                        background: "color-mix(in srgb,var(--color-text) 4%,transparent)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 12,
                          width: 58,
                          color: "color-mix(in srgb,var(--color-text) 55%,transparent)",
                        }}
                      >
                        Slot {i + 1}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        style={{ fontSize: 12 }}
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const [path] = await transfer([f], "banner");
                          if (!path) return;
                          const banners = settings.banners.slice();
                          banners[i] = path;
                          patchSettings({ banners });
                        }}
                      />
                      {src && (
                        <>
                          <span
                            style={{
                              width: 120,
                              height: 54,
                              borderRadius: "var(--radius-sm)",
                              backgroundColor: "#0f1a2b",
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                              backgroundImage: `url("${src}")`,
                            }}
                          />
                          <button
                            className="btn ghost"
                            style={{ color: "var(--color-danger)", padding: "6px 10px", fontSize: 12 }}
                            onClick={() => {
                              const banners = settings.banners.slice();
                              if (!confirm("Hapus banner?")) return;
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

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 13.5 }}>
                    Screenshot testimoni
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ fontSize: 12 }}
                    onChange={async (e) => {
                      const files = Array.from(e.target.files || []);
                      if (!files.length) return;
                      const paths = await transfer(files, "testi");
                      if (!paths.length) return;
                      const added = paths.map((image, i) => ({ image, id: -Date.now() - i }));
                      setTestis((t) => [...t, ...added]);
                      touch();
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {testis.length === 0 && (
                    <div style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
                      Belum ada screenshot.
                    </div>
                  )}
                  {testis.map((t, idx) => (
                    <div key={t.id} style={{ position: "relative" }}>
                      <span
                        style={{
                          display: "block",
                          width: 96,
                          height: 130,
                          borderRadius: "var(--radius-sm)",
                          backgroundColor: "#0f1a2b",
                          backgroundSize: "cover",
                          backgroundPosition: "top center",
                          backgroundImage: `url("${t.image}")`,
                        }}
                      />
                      <button
                        onClick={() => {
                          if (!confirm("Hapus testimoni?")) return;
                          setTestis((list) => list.filter((_, j) => j !== idx));
                          touch();
                        }}
                        style={{
                          position: "absolute",
                          right: 4,
                          top: 4,
                          border: 0,
                          borderRadius: 3,
                          background: "#0b1020",
                          color: "var(--color-danger)",
                          cursor: "pointer",
                          fontSize: 11,
                          padding: "3px 6px",
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "ulasan" && (
              <div className="panel card" style={{ padding: 22, gap: 14 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <h6 style={{ color: "var(--color-accent)", margin: 0 }}>Ulasan Pengunjung</h6>
                  <span style={{ fontSize: 12, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>
                    {pendingReviews} menunggu · {reviews.length - pendingReviews} tampil
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 12.5,
                    color: "color-mix(in srgb,var(--color-text) 60%,transparent)",
                    lineHeight: 1.55,
                  }}
                >
                  Ulasan baru dari pengunjung masuk sebagai <b>Pending</b> dan belum tampil di website. Klik
                  <b> Approve</b> agar tampil, atau <b>Hapus</b> untuk membuang. Perubahan di sini langsung
                  tersimpan (tidak perlu tombol &ldquo;Simpan perubahan&rdquo;).
                </div>

                <div className="seg">
                  {["", "pending", "approved"].map((k) => (
                    <button className={reviewFilter === k ? "active" : ""} key={k} onClick={() => filterReview(k)}>
                      {k || "Semua"}
                    </button>
                  ))}
                </div>
                {reviews.length === 0 && (
                  <div style={{ fontSize: 12.5, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
                    Belum ada ulasan masuk.
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {reviews
                    .filter((r) => !reviewFilter || r.status === reviewFilter)
                    .map((r) => {
                      const pending = r.status === "pending";
                      const busy = busyReview !== null;
                      return (
                        <div
                          key={r.id}
                          style={{
                            padding: 14,
                            borderRadius: "var(--radius-sm)",
                            background: "color-mix(in srgb,var(--color-text) 4%,transparent)",
                            border: pending
                              ? "1px solid color-mix(in srgb,var(--color-warning) 45%,transparent)"
                              : "1px solid transparent",
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                            <span style={{ fontFamily: "var(--font-heading),monospace", fontSize: 13 }}>
                              {r.name}
                            </span>
                            <span style={{ color: "var(--color-accent)", fontSize: 12, letterSpacing: ".12em" }}>
                              {"★".repeat(r.rating)}
                              <span style={{ color: "color-mix(in srgb,var(--color-text) 22%,transparent)" }}>
                                {"★".repeat(5 - r.rating)}
                              </span>
                            </span>
                            {r.service && (
                              <span className="tag tag-neutral" style={{ fontSize: 10 }}>
                                {r.service}
                              </span>
                            )}
                            <span
                              className={pending ? "tag" : "tag tag-accent"}
                              style={{
                                fontSize: 10,
                                marginLeft: "auto",
                                ...(pending
                                  ? {
                                      background: "color-mix(in srgb,var(--color-warning) 18%,transparent)",
                                      color: "var(--color-warning)",
                                    }
                                  : {}),
                              }}
                            >
                              {pending ? "Pending" : "Tampil"}
                            </span>
                          </div>
                          <div
                            style={{
                              fontSize: 13,
                              lineHeight: 1.55,
                              color: "color-mix(in srgb,var(--color-text) 82%,transparent)",
                            }}
                          >
                            {r.comment}
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                            <span
                              style={{
                                fontSize: 11,
                                color: "color-mix(in srgb,var(--color-text) 45%,transparent)",
                                marginRight: "auto",
                              }}
                            >
                              {whenLabel(r.createdAt)}
                            </span>
                            {pending ? (
                              <button
                                className="btn primary"
                                style={{ padding: "7px 14px" }}
                                disabled={busy}
                                onClick={() => reviewAction(r.id, "approve")}
                              >
                                {busy ? "…" : "Approve"}
                              </button>
                            ) : (
                              <button
                                className="btn secondary"
                                style={{ padding: "7px 14px" }}
                                disabled={busy}
                                onClick={() => reviewAction(r.id, "unapprove")}
                              >
                                {busy ? "…" : "Sembunyikan"}
                              </button>
                            )}
                            <button
                              className="btn ghost"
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
          </fieldset>
        </main>
      </div>
    </div>
  );
}
function rateDiffText(prev: SettingsDTO["rates"], next: SettingsDTO["rates"]): string | null {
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
    <label className="field" style={style}>
      <span>{label}</span>
      {children}
    </label>
  );
}
