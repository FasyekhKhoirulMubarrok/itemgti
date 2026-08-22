"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/lib/i18n";
import { REVIEW_SERVICES } from "@/lib/reviews";
import type { ReviewDTO } from "@/lib/types";

function Stars({ value, size = 13 }: { value: number; size?: number }) {
  return (
    <span
      aria-label={`${value}/5`}
      style={{ color: "var(--color-accent)", fontSize: size, letterSpacing: ".12em", whiteSpace: "nowrap" }}
    >
      <span>{"★".repeat(value)}</span>
      <span style={{ color: "color-mix(in srgb,var(--color-text) 22%,transparent)" }}>
        {"★".repeat(5 - value)}
      </span>
    </span>
  );
}

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <span style={{ display: "inline-flex", gap: 4 }} onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} bintang`}
          onMouseEnter={() => setHover(n)}
          onFocus={() => setHover(n)}
          onClick={() => onChange(n)}
          style={{
            border: 0,
            background: "transparent",
            cursor: "pointer",
            padding: 0,
            lineHeight: 1,
            fontSize: 26,
            color: n <= shown ? "var(--color-accent)" : "color-mix(in srgb,var(--color-text) 22%,transparent)",
          }}
        >
          ★
        </button>
      ))}
    </span>
  );
}

function whenLabel(iso: string, lang: string): string {
  return new Date(iso).toLocaleDateString(lang === "en" ? "en-GB" : "id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function Reviews({ reviews }: { reviews: ReviewDTO[] }) {
  const { L } = useLang();

  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const avg = useMemo(() => {
    if (!reviews.length) return 0;
    return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  }, [reviews]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (rating < 1) {
      setError(L("Pilih rating bintang dulu.", "Please pick a star rating."));
      return;
    }
    if (name.trim().length < 2) {
      setError(L("Isi nama kamu.", "Enter your name."));
      return;
    }
    if (comment.trim().length < 4) {
      setError(L("Tulis ulasannya sedikit lebih panjang.", "Write a slightly longer review."));
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, rating, service, comment, website }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "gagal");
      setDone(true);
      setRating(0);
      setName("");
      setService("");
      setComment("");
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "gagal"
          ? err.message
          : L("Gagal mengirim. Coba lagi.", "Failed to send. Try again.")
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="ulasan" style={{ padding: "80px 0 0" }}>
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, flexWrap: "wrap", marginBottom: 24 }}>
        <div>
          <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>{L("Ulasan Pembeli", "Buyer Reviews")}</h6>
          <h2 style={{ margin: 0, letterSpacing: "-.025em", fontSize: 22 }}>
            {L("Apa kata mereka yang sudah transaksi.", "What buyers say after a deal.")}
          </h2>
        </div>
        {reviews.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 30, lineHeight: 1, color: "var(--color-accent)" }}>
              {avg.toFixed(1)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Stars value={Math.round(avg)} />
              <span style={{ fontSize: 11.5, color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>
                {reviews.length} {L("ulasan", "reviews")}
              </span>
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,360px)",
          gap: 18,
          alignItems: "start",
        }}
        className="ulasan-grid"
      >
        {/* Daftar ulasan approved */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 12 }}>
          {reviews.length === 0 && (
            <div
              className="card"
              style={{ padding: 22, color: "color-mix(in srgb,var(--color-text) 55%,transparent)", fontSize: 13.5 }}
            >
              {L(
                "Belum ada ulasan yang tampil. Jadilah yang pertama menulis ulasan lewat form di samping.",
                "No reviews yet. Be the first to leave one using the form."
              )}
            </div>
          )}
          {reviews.map((r) => (
            <div
              key={r.id}
              className="card"
              style={{ padding: 16, display: "flex", flexDirection: "column", gap: 9, boxShadow: "var(--shadow-sm)" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-heading),monospace", fontSize: 12.5 }}>{r.name}</span>
                <Stars value={r.rating} />
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "color-mix(in srgb,var(--color-text) 82%,transparent)" }}>
                {r.comment}
              </p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", marginTop: "auto" }}>
                {r.service ? <span className="tag tag-accent" style={{ fontSize: 10 }}>{r.service}</span> : <span />}
                <span style={{ fontSize: 11, color: "color-mix(in srgb,var(--color-text) 45%,transparent)" }}>
                  {whenLabel(r.createdAt, L("id", "en"))}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Form kirim ulasan */}
        <div className="card elev-sm" style={{ padding: 20, position: "sticky", top: 78, display: "flex", flexDirection: "column", gap: 13 }}>
          <div className="card-kicker">{L("Tulis Ulasan", "Write a Review")}</div>
          {done ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "6px 0" }}>
              <div style={{ fontFamily: "var(--font-heading),monospace", color: "var(--color-online)", fontSize: 14 }}>
                {L("Terima kasih! ✓", "Thank you! ✓")}
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: "color-mix(in srgb,var(--color-text) 65%,transparent)" }}>
                {L(
                  "Ulasan kamu terkirim dan akan tampil setelah dicek admin.",
                  "Your review was sent and will appear after admin review."
                )}
              </p>
              <button className="btn btn-secondary" type="button" onClick={() => setDone(false)} style={{ width: "fit-content" }}>
                {L("Tulis lagi", "Write another")}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 13 }}>
              <div className="field">
                <label>{L("Rating", "Rating")}</label>
                <StarPicker value={rating} onChange={setRating} />
              </div>
              <div className="field">
                <label>{L("Layanan yang diulas", "Service reviewed")}</label>
                <select className="input" value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="">{L("— pilih (opsional) —", "— choose (optional) —")}</option>
                  {REVIEW_SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>{L("Nama", "Name")}</label>
                <input className="input" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder={L("Nama kamu", "Your name")} />
              </div>
              <div className="field">
                <label>{L("Ulasan", "Review")}</label>
                <textarea
                  className="input"
                  rows={4}
                  value={comment}
                  maxLength={500}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={L("Ceritakan pengalaman transaksimu…", "Tell us about your deal…")}
                />
              </div>

              {/* Honeypot anti-bot — disembunyikan dari user */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                aria-hidden="true"
              />

              {error && <div style={{ fontSize: 12.5, color: "var(--color-danger)" }}>{error}</div>}
              <button className="btn btn-primary" type="submit" disabled={sending} style={{ justifyContent: "center" }}>
                {sending ? L("Mengirim…", "Sending…") : L("Kirim ulasan", "Send review")}
              </button>
              <p style={{ margin: 0, fontSize: 11, color: "color-mix(in srgb,var(--color-text) 45%,transparent)", lineHeight: 1.5 }}>
                {L("Ulasan tampil setelah dicek admin.", "Reviews appear after admin approval.")}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
