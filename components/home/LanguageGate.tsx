"use client";
import { useLang } from "@/lib/i18n";
import { waLink, prettyWa } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";
import { Languages } from "../Navbar";
export default function LanguageGate({
  settings,
  enter,
}: {
  settings: SettingsDTO;
  enter: (page: string) => void;
}) {
  const { L } = useLang();
  return (
    <main className="welcome-page" id="welcome" aria-labelledby="welcomeTitle">
      <div className="welcome-sky" aria-hidden="true">
        <img src="/world/cloud.webp" className="welcome-cloud bg-cloud-left" alt="" />
        <img src="/world/cloud-alt.webp" className="welcome-cloud bg-cloud-right" alt="" />
        <img src="/world/tree.webp" className="welcome-tree bg-tree-left" alt="" />
        <img src="/world/tree.webp" className="welcome-tree bg-tree-right" alt="" />
        <span className="pixel-glint welcome-spark-a"></span>
        <span className="pixel-glint welcome-spark-b"></span>
      </div>
      <div className="welcome-floor" aria-hidden="true"></div>
      <div className="welcome-card">
        <div className="welcome-content">
          <div className="logo welcome-brand">
            <img src="/world/owner.webp" alt="" />
            <div>
              <strong>
                ITEM<span className="accent">GTI</span>
              </strong>
              <span>GROWTOPIA TRADING</span>
            </div>
          </div>
          <h1 id="welcomeTitle">
            <span className="welcome-heading-line">{L("Jual & Beli", "Buy & Sell")}</span>
            <br />
            DL / BGL
            <br />
            <span className="welcome-heading-accent">Growtopia.</span>
          </h1>
          <p className="welcome-description">
            {L(
              "Store terpercaya sejak 2021 — DL, BGL, akun, midman & jasa take BGL Donation Box.",
              "Your Growtopia store since 2021 — DL, BGL, accounts, midman & BGL Donation Box service.",
            )}
          </p>
          <div className="welcome-choice">
            <div className="welcome-lang-row">
              <span className="welcome-choice-label">{L("Bahasa", "Language")}</span>
              <Languages welcome />
            </div>
            <div className="welcome-actions">
              <button
                onClick={() => enter("home")}
                className="welcome-service welcome-service-primary"
                type="button"
              >
                <span className="welcome-service-icon">
                  <img src="/world/dl.png" alt="" />
                </span>
                <span className="welcome-service-label">{L("Jual & Beli DL BGL", "Buy & Sell DL BGL")}</span>
                <span className="welcome-service-arrow" aria-hidden="true">
                  →
                </span>
              </button>
              <button
                onClick={() => enter("catalog")}
                className="welcome-service welcome-service-account"
                type="button"
              >
                <span className="welcome-service-icon welcome-shop-icon">
                  <img src="/world/shop-small.webp" alt="" />
                </span>
                <span className="welcome-service-label">
                  {L("Jual & Beli Akun Growtopia", "Buy & Sell Growtopia Accounts")}
                </span>
                <span className="welcome-service-arrow" aria-hidden="true">
                  →
                </span>
              </button>
              <a
                href={settings.chWa}
                className="welcome-service welcome-service-wa"
                target="_blank"
                rel="noopener"
              >
                <span className="welcome-service-icon">
                  <img src="/world/whatsapp.webp" alt="" />
                </span>
                <span className="welcome-service-label">
                  {L(
                    "Join Saluran WA ! Dapetin Promo tiap transaksi nya 👋🏻",
                    "Join Our WA Channel! Get promos on every transaction 👋🏻",
                  )}
                </span>
                <span className="welcome-service-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
          <div className="welcome-contacts">
            <a href={"https://instagram.com/" + settings.ig} target="_blank" rel="noopener">
              <img src="/world/instagram.webp" alt="" />@{settings.ig}
            </a>
            <a href={waLink(settings.wa)} target="_blank" rel="noopener">
              <img src="/world/whatsapp.webp" alt="" />
              {prettyWa(settings.wa)}
            </a>
            <span>Est. 2021</span>
          </div>
        </div>
        <div className="welcome-scene" aria-hidden="true">
          <img src="/world/cloud.webp" className="welcome-cloud scene-cloud-one" alt="" />
          <img src="/world/cloud-alt.webp" className="welcome-cloud scene-cloud-two" alt="" />
          <img src="/world/tree.webp" className="welcome-scene-tree" alt="" />
          <img src="/world/shop.webp" className="welcome-kiosk" alt="" />
          <img src="/world/mascot.png" className="welcome-mascot" alt="" />
          <div className="welcome-lock welcome-lock-dl">
            <img src="/world/dl.png" alt="" />
          </div>
          <div className="welcome-lock welcome-lock-bgl">
            <img src="/world/bgl.jpg" alt="" />
          </div>
          <span className="pixel-glint scene-spark-one"></span>
          <span className="pixel-glint scene-spark-two"></span>
          <span className="pixel-glint scene-spark-three"></span>
          <div className="welcome-scene-ground"></div>
        </div>
      </div>
    </main>
  );
}
