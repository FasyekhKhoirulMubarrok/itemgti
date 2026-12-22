"use client";

import Modal from "../Modal";
import ScrollButtons from "../ScrollButtons";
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
      <span style={{ color: "color-mix(in srgb,var(--color-text) 55%,transparent)" }}>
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
          onBlur={() => setHover(0)}
          aria-pressed={value === n}
          onClick={() => onChange(n)}
          style={{
            border: 0,
            background: "transparent",
            cursor: "pointer",
            padding: 0,
            lineHeight: 1,
            fontSize: 26,
            color: n <= shown ? "var(--color-accent)" : "color-mix(in srgb,var(--color-text) 55%,transparent)",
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
  const { L, lang } = useLang();

  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [open, setOpen] = useState(false);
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
          : L("Gagal mengirim. Coba lagi.", "Failed to send. Try again."),
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="wrap">
      <div className="section-heading">
        <div>
          <div className="eyebrow">{L("Ulasan pembeli", "Buyer reviews")}</div>
          <h2>{L("Apa Kata Pelanggan?", "What Customers Say")}</h2>
        </div>
        <div className="review-summary">
          <strong>{avg.toFixed(1)}</strong>
          <Stars value={Math.round(avg)} />
          <small>
            {reviews.length} {L("ulasan", "reviews")}
          </small>
        </div>
      </div>
      <div className="reviews" id="reviewList">
        {reviews.map((r) => (
          <article className="panel review" key={r.id}>
            <div className="review-top">
              <strong>{r.name}</strong>
              <Stars value={r.rating} />
            </div>
            <blockquote>“{r.comment}”</blockquote>
            <div className="review-bottom">
              <span className="pill blue">{r.service}</span>
              <small>{whenLabel(r.createdAt, lang)}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="review-actions">
        <button className="btn secondary" onClick={() => setOpen(true)}>
          {L("Tulis Ulasan", "Write a review")} →
        </button>
        <div className="row">
          <ScrollButtons id="reviewList" />
        </div>
      </div>
      {open && (
        <Modal title={L("Tulis Ulasan", "Write a Review")} close={() => setOpen(false)}>
          {done ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "6px 0" }}>
              <div
                style={{ fontFamily: "var(--font-heading),monospace", color: "var(--color-online)", fontSize: 14 }}
              >
                {L("Terima kasih! ✓", "Thank you! ✓")}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 13,
                  lineHeight: 1.55,
                  color: "color-mix(in srgb,var(--color-text) 65%,transparent)",
                }}
              >
                {L(
                  "Ulasan kamu terkirim dan akan tampil setelah dicek admin.",
                  "Your review was sent and will appear after admin review.",
                )}
              </p>
              <button
                className="btn secondary"
                type="button"
                onClick={() => setDone(false)}
                style={{ width: "fit-content" }}
              >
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
                <label htmlFor="review-select">{L("Layanan yang diulas", "Service reviewed")}</label>
                <select
                  id="review-select"
                  className="input"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="">{L("— pilih (opsional) —", "— choose (optional) —")}</option>
                  {REVIEW_SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="review-input">{L("Nama", "Name")}</label>
                <input
                  id="review-input"
                  className="input"
                  value={name}
                  maxLength={40}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={L("Nama kamu", "Your name")}
                />
              </div>
              <div className="field">
                <label htmlFor="review-textarea">{L("Ulasan", "Review")}</label>
                <textarea
                  id="review-textarea"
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
              <button
                className="btn primary"
                type="submit"
                disabled={sending}
                style={{ justifyContent: "center" }}
              >
                {sending ? L("Mengirim…", "Sending…") : L("Kirim ulasan", "Send review")}
              </button>
              <p
                style={{
                  margin: 0,
                  fontSize: 11,
                  color: "color-mix(in srgb,var(--color-text) 45%,transparent)",
                  lineHeight: 1.5,
                }}
              >
                {L("Ulasan tampil setelah dicek admin.", "Reviews appear after admin approval.")}
              </p>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}
