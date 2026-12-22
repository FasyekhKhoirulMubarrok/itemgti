"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { waLink, prettyWa } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";
export default function Footer({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  return (
    <>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Link href={"/#top"} className="logo">
                <img src="/world/owner.webp" alt="ItemGTI" />
                <div>
                  <strong>
                    ITEM<span className="accent">GTI</span>
                  </strong>
                  <span>GROWTOPIA TRADING</span>
                </div>
              </Link>
              <p>
                {L(
                  "Jalur langsung untuk kebutuhan DL/BGL, akun, dan layanan Growtopia.",
                  "Your direct connection for DL/BGL, accounts and Growtopia services.",
                )}
              </p>
            </div>
            <div className="footer-col">
              <strong>{L("Layanan", "Services")}</strong>
              <a href={"/#rate"}>DL / BGL</a>
              <a href={"/katalog"}>{L("Katalog Akun", "Account Catalog")}</a>
            </div>
            <div className="footer-col">
              <strong>{L("Informasi", "Information")}</strong>
              <a href={"/#testimoni"}>{L("Testimoni", "Testimonials")}</a>
              <a href={"/#ulasan"}>{L("Ulasan", "Reviews")}</a>
              <a href={"/faq"}>FAQ</a>
              <a href={"/#tentang"}>{L("Tentang", "About")}</a>
            </div>
            <div className="footer-col">
              <strong>{L("Hubungi Kami", "Contact")}</strong>
              <a href={waLink(settings.wa)} target="_blank" rel="noopener">
                {prettyWa(settings.wa)} ↗
              </a>
              <a href={"https://instagram.com/" + settings.ig} target="_blank" rel="noopener">
                @{settings.ig} ↗
              </a>
              <span>{settings.hours}</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ItemGTI · Growtopia Trading</span>
            <a href={settings.chWa}>WhatsApp Channel ↗</a>
            <a href={settings.chIg}>Instagram Channel ↗</a>
          </div>
        </div>
      </footer>
      <a
        href={waLink(settings.wa, "Halo ItemGTI")}
        target="_blank"
        rel="noreferrer"
        className="btn primary shortcut"
      >
        <img src="/world/whatsapp.webp" className="wa-icon" alt="" />
        <span>{L("Chat Kami", "Chat Us")}</span> ↗
      </a>
    </>
  );
}
