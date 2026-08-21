"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import type { SettingsDTO } from "@/lib/types";

export default function BannerCarousel({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  const [slide, setSlide] = useState(0);
  const banners = settings.banners.slice(0, 5);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % 5), 5200);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ padding: "34px 0 0" }}>
      <div
        style={{
          position: "relative",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          boxShadow: "var(--shadow-sm)",
          background: "var(--color-surface)",
        }}
      >
        <div
          style={{
            display: "flex",
            transition: "transform .7s cubic-bezier(.4,0,.2,1)",
            transform: `translateX(${-100 * slide}%)`,
          }}
        >
          {banners.map((src, i) => (
            <div key={i} style={{ flex: "0 0 100%", height: 360, position: "relative" }}>
              {src ? (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundImage: `url("${src}")`,
                  }}
                />
              ) : (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "grid",
                    placeItems: "center",
                    background: "repeating-linear-gradient(45deg,#16233a,#16233a 12px,#182740 12px,#182740 24px)",
                    color: "color-mix(in srgb,var(--color-text) 40%,transparent)",
                    fontSize: 13,
                    textAlign: "center",
                    padding: 20,
                  }}
                >
                  {L(`Slot promo / giveaway ${i + 1} — banner 1600×720`, `Promo / giveaway slot ${i + 1} — banner 1600×720`)}
                </span>
              )}
              {i === 0 && settings.promo && (
                <div
                  style={{
                    position: "absolute",
                    inset: "auto 0 0 0",
                    padding: "22px 24px",
                    background: "linear-gradient(to top,#121c2e 10%,transparent)",
                    fontFamily: "var(--font-heading),monospace",
                    fontSize: 14,
                  }}
                >
                  {settings.promo}
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", right: 20, bottom: 18, display: "flex", gap: 7, zIndex: 2 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setSlide(i)}
              style={{
                width: 24,
                height: 4,
                border: 0,
                padding: 0,
                borderRadius: 99,
                cursor: "pointer",
                background: i === slide ? "var(--color-accent)" : "color-mix(in srgb, var(--color-text) 25%, transparent)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
