"use client";

import { useEffect } from "react";

// Penampil foto full-size. Muncul saat `src` tidak null. Klik latar / tombol ✕
// / tekan Esc untuk menutup.
export default function Lightbox({
  src,
  caption,
  onClose,
}: {
  src: string | null;
  caption?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="dialog-backdrop"
      style={{ zIndex: 90, padding: 24, background: "color-mix(in srgb,#05070c 82%,transparent)" }}
      onClick={onClose}
    >
      <div
        style={{ position: "relative", maxWidth: "min(1100px,94vw)", display: "flex", flexDirection: "column", gap: 10 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          style={{
            position: "absolute",
            top: -14,
            right: -14,
            zIndex: 2,
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "1px solid var(--color-divider)",
            background: "var(--color-surface)",
            color: "var(--color-text)",
            cursor: "pointer",
            fontSize: 16,
            lineHeight: 1,
            boxShadow: "var(--shadow-md)",
          }}
        >
          ✕
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={caption || ""}
          style={{
            display: "block",
            maxWidth: "94vw",
            maxHeight: caption ? "80vh" : "86vh",
            width: "auto",
            height: "auto",
            borderRadius: "var(--radius-md)",
            boxShadow: "var(--shadow-lg)",
            background: "#101a2a",
          }}
        />
        {caption && (
          <div
            style={{
              textAlign: "center",
              fontFamily: "var(--font-heading),monospace",
              fontSize: 14,
              textTransform: "uppercase",
              color: "color-mix(in srgb,var(--color-text) 80%,transparent)",
            }}
          >
            {caption}
          </div>
        )}
      </div>
    </div>
  );
}
