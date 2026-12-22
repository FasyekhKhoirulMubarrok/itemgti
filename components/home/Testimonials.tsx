"use client";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import type { SettingsDTO, TestimonialDTO } from "@/lib/types";
import ScrollButtons from "../ScrollButtons";
import Lightbox from "../Lightbox";
export default function Testimonials({
  settings,
  testimonials,
}: {
  settings: SettingsDTO;
  testimonials: TestimonialDTO[];
}) {
  const { L } = useLang();
  const [photo, setPhoto] = useState("");
  return (
    <div className="wrap">
      <div className="section-heading">
        <div>
          <div className="eyebrow">{L("Testimoni DL & BGL", "DL & BGL Testimonials")}</div>
          <h2>{L("Bukti Transaksi Pelanggan.", "Customer Transactions.")}</h2>
        </div>
        <div className="row">
          {testimonials.length > 0 && <ScrollButtons id="proofList" />}
          <a className="btn small secondary" href={"https://instagram.com/" + settings.ig}>
            Instagram ↗
          </a>
        </div>
      </div>
      <div className="proofs" id="proofList">
        {testimonials.length
          ? testimonials.map((t) => (
              <button key={t.id} className="panel proof" onClick={() => setPhoto(t.image)}>
                <img loading="lazy" src={t.image} alt={L("Testimoni", "Testimonial")} />
              </button>
            ))
          : L("Belum ada testimoni.", "No testimonials yet.")}
      </div>
      {photo && <Lightbox src={photo} title={L("Testimoni", "Testimonial")} close={() => setPhoto("")} />}
    </div>
  );
}
