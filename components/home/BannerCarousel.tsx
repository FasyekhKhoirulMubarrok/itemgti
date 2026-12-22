"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import type { SettingsDTO } from "@/lib/types";
export function useSlides(count: number) {
  const { L } = useLang();
  const [index, go] = useState(0),
    [paused, pause] = useState(false),
    [hover, setHover] = useState(false),
    [focus, setFocus] = useState(false),
    [hidden, hide] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => hide(document.hidden || media.matches);
    sync();
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
    };
  }, []);
  const stop = paused || hover || focus || hidden || count < 2;
  useEffect(() => {
    if (stop) return;
    const t = setTimeout(() => go((index + 1) % count), 8000);
    return () => clearTimeout(t);
  }, [stop, index, count]);
  return {
    index,
    go,
    handlers: {
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: () => setFocus(false),
    },
    play: (
      <button
        className="iconbtn"
        aria-label={paused ? L("Putar", "Play") : L("Jeda", "Pause")}
        onClick={() => pause(!paused)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    ),
    progress: <span key={index} style={{ animation: stop ? "none" : "slideTime 8s linear forwards" }} />,
  };
}
export default function BannerCarousel({ settings }: { settings: SettingsDTO }) {
  const images = settings.banners.filter(Boolean);
  const { index, go, handlers, play, progress } = useSlides(images.length);
  const { L } = useLang();
  return (
    <section className="section banner-section" id="promo">
      <div className="wrap">
        <div className="world-banner" {...handlers}>
          <div className="banner-viewport">
            <div className={"banner-stage " + (images.length ? "has-banner-image" : "")}>
              {images.length ? (
                <img
                  className="banner-real-image"
                  src={images[index]}
                  alt={settings.promo || "ItemGTI"}
                  loading="lazy"
                />
              ) : (
                <>
                  <div className="banner-scene">
                    <img className="banner-cloud" src="/world/cloud.webp" alt="" />
                    <img className="banner-tree" src="/world/tree.webp" alt="" />
                    <div className="banner-ground" />
                  </div>
                  <div className="banner-copy">
                    <h2>ItemGTI</h2>
                    <p>{settings.promo}</p>
                    <div className="banner-methods">
                      {settings.payments.map((p, i) => (
                        <span key={i}>{p}</span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          {images.length > 0 && (
            <div className="banner-controls">
              <span>{settings.promo}</span>
              {images.length > 1 && (
                <>
                  <div className="banner-dots">
                    {images.map((src, i) => (
                      <button
                        key={i}
                        className={i === index ? "active" : ""}
                        aria-label={"Banner " + (i + 1)}
                        onClick={() => go(i)}
                      />
                    ))}
                  </div>
                  <div className="banner-control-right">
                    <button
                      className="iconbtn"
                      aria-label={L("Sebelumnya", "Previous")}
                      onClick={() => go((index + images.length - 1) % images.length)}
                    >
                      ‹
                    </button>
                    {play}
                    <button
                      className="iconbtn"
                      aria-label={L("Berikutnya", "Next")}
                      onClick={() => go((index + 1) % images.length)}
                    >
                      ›
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
          <div className="banner-timer">{progress}</div>
        </div>
      </div>
    </section>
  );
}
