"use client";

import { useEffect } from "react";

export type ModalData = {
  kicker: string;
  title: string;
  body: string;
  metaLabel: string;
  meta: string;
  closeLabel: string;
  ctaLabel: string;
  ctaHref: string;
};

export default function Dialog({
  data,
  onClose,
}: {
  data: ModalData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!data) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div className="dialog-backdrop" style={{ zIndex: 80 }} onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="card-kicker">{data.kicker}</div>
        <div className="dialog-title">{data.title}</div>
        <div className="dialog-body" style={{ whiteSpace: "pre-line" }}>
          {data.body}
        </div>
        <div style={{ height: 1, background: "var(--color-divider)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
          <span className="text-muted">{data.metaLabel}</span>
          <span>{data.meta}</span>
        </div>
        <div className="dialog-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            {data.closeLabel}
          </button>
          <a className="btn btn-primary" href={data.ctaHref} target="_blank" rel="noreferrer">
            {data.ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
