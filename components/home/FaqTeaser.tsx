"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { FaqDTO } from "@/lib/types";

export default function FaqTeaser({ faqs }: { faqs: FaqDTO[] }) {
  const { L } = useLang();
  const teaser = faqs.slice(0, 3);
  return (
    <section id="faq" style={{ padding: "80px 0 0" }}>
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, flexWrap: "wrap", marginBottom: 22 }}>
        <div>
          <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>FAQ</h6>
          <h2 style={{ margin: 0, fontSize: 22 }}>{L("Yang paling sering ditanya.", "The questions we get most.")}</h2>
        </div>
        <Link className="btn btn-secondary" href="/faq">
          {L("Lihat semua pertanyaan →", "All questions →")}
        </Link>
      </div>
      <div className="grid-3">
        {teaser.map((f) => (
          <Link key={f.id} href="/faq" className="card elev-sm hover-md" style={{ padding: 18, gap: 8, color: "var(--color-text)" }}>
            <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 14.5 }}>{f.q}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.5, color: "color-mix(in srgb,var(--color-text) 62%,transparent)" }}>
              {f.a.split("\n")[0].slice(0, 96)}…
            </div>
            <div style={{ fontSize: 12, color: "var(--color-accent)", marginTop: "auto", paddingTop: 6 }}>
              {L("Baca jawabannya →", "Read the answer →")}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
