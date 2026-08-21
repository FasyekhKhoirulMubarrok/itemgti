"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { buildTestimonials } from "@/lib/testimonials";
import Dialog, { type ModalData } from "@/components/Dialog";
import type { SettingsDTO, TestimonialDTO } from "@/lib/types";

export default function Testimonials({
  settings,
  testimonials,
}: {
  settings: SettingsDTO;
  testimonials: TestimonialDTO[];
}) {
  const { lang, L } = useLang();
  const [modal, setModal] = useState<ModalData | null>(null);

  const entries = buildTestimonials(testimonials.map((t) => t.image));
  const loop = entries.concat(entries); // duplikat agar marquee mulus

  return (
    <section id="testimoni" style={{ padding: "80px 0 0" }}>
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, flexWrap: "wrap", marginBottom: 24 }}>
        <div>
          <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>{L("Testimoni DL & BGL", "Reviews")}</h6>
          <h2 style={{ margin: 0, letterSpacing: "-.025em", fontSize: 22 }}>
            {L("20 screenshot chat dari pembeli asli.", "20 chat screenshots from real buyers.")}
          </h2>
        </div>
        <a className="btn btn-ghost" href={"https://instagram.com/" + settings.ig} target="_blank" rel="noreferrer">
          {L("Lebih banyak di @itemgtii →", "More on @itemgtii →")}
        </a>
      </div>

      <div
        style={{
          overflow: "hidden",
          maskImage: "linear-gradient(to right,transparent,#000 50px,#000 calc(100% - 50px),transparent)",
          WebkitMaskImage: "linear-gradient(to right,transparent,#000 50px,#000 calc(100% - 50px),transparent)",
        }}
      >
        <div className="marquee" style={{ display: "flex", gap: 12, width: "max-content" }}>
          {loop.map((t, i) => (
            <div
              key={i}
              onClick={() =>
                setModal({
                  kicker: `${L("Testimoni ", "Review ")}${t.index + 1}/20`,
                  title: `${t.name} · ${t.amount}`,
                  body:
                    (lang === "en" ? t.quoteEn : t.quoteId) +
                    "\n\n" +
                    (lang === "en" ? "From " : "Dari ") +
                    t.city +
                    ". " +
                    (lang === "en"
                      ? "Screenshots can be replaced from the admin page."
                      : "Screenshot bisa diganti dari halaman admin."),
                  metaLabel: L("Kota", "City"),
                  meta: t.city,
                  closeLabel: L("Tutup", "Close"),
                  ctaLabel: L("Lihat di Instagram", "See on Instagram"),
                  ctaHref: "https://instagram.com/" + settings.ig,
                })
              }
              className="hover-md"
              style={{
                width: 168,
                flex: "none",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                background: "var(--color-surface)",
                boxShadow: "var(--shadow-sm)",
                cursor: "pointer",
              }}
            >
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    display: "block",
                    width: "100%",
                    height: 250,
                    backgroundColor: "#101a2a",
                    backgroundSize: "cover",
                    backgroundPosition: "top center",
                    backgroundImage: `url("${t.image}")`,
                  }}
                />
                <div style={{ position: "absolute", right: 8, top: 8 }}>
                  <span className="tag tag-accent" style={{ fontSize: 10, whiteSpace: "nowrap" }}>
                    {t.amount}
                  </span>
                </div>
              </div>
              <div style={{ padding: "10px 11px 12px" }}>
                <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 12.5 }}>{t.name}</div>
                <div style={{ color: "var(--color-accent)", fontSize: 10.5, letterSpacing: ".14em" }}>★★★★★</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog data={modal} onClose={() => setModal(null)} />
    </section>
  );
}
