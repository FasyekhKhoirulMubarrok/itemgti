"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/format";
import type { FaqDTO, SettingsDTO } from "@/lib/types";
export function Questions({ faqs }: { faqs: FaqDTO[] }) {
  const { L } = useLang();
  return (
    <div className="faq-list">
      {faqs.length
        ? faqs.map((f, i) => (
            <details key={f.id} className="faq-item" open={i === 0}>
              <summary>{f.q}</summary>
              <p style={{ whiteSpace: "pre-line" }}>{f.a}</p>
            </details>
          ))
        : L("Pertanyaan tidak ditemukan.", "No questions found.")}
    </div>
  );
}
export default function FaqClient({ faqs, settings }: { faqs: FaqDTO[]; settings: SettingsDTO }) {
  const { L } = useLang();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");

  return (
    <div className="store">
      <Navbar settings={settings} />
      <main className="page current subpage" id="page-faq">
        <div className="wrap">
          <Link className="back" href="/#top">
            ← {L("Kembali ke halaman utama", "Back to homepage")}
          </Link>
          <div className="eyebrow">FAQ</div>
          <h1>{L("Pertanyaan yang Sering Masuk.", "Frequently Asked Questions.")}</h1>
          <p>
            {L(
              "Kalau jawabannya belum ada, chat saja langsung ke tim kami.",
              "If you cannot find an answer, contact our team.",
            )}
          </p>
          <div className="faq-layout">
            <div>
              <label className="field">
                {L("Cari Pertanyaan", "Search FAQ")}
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
              </label>
              <a style={{ marginTop: 15 }} className="btn primary" href={waLink(settings.wa)}>
                {L("Chat Tim Kami", "Chat Our Team")}
              </a>
            </div>
            <Questions
              faqs={faqs.filter((f) => (f.q + " " + f.a).toLowerCase().includes(query.trim().toLowerCase()))}
            />
          </div>
        </div>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
