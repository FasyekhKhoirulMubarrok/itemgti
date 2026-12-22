"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/format";
import type { SettingsDTO } from "@/lib/types";
import StoreStatus from "./StoreStatus";
import Modal from "./Modal";
export function Languages({ welcome = false }) {
  const { lang, setLang } = useLang();
  const choices = (["id", "en"] as const).map((code) => (
    <button
      key={code}
      aria-pressed={lang === code}
      aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
      className={(welcome ? "welcome-language " : "") + (lang === code ? "active" : "")}
      onClick={(e) => {
        setLang(code);
        e.currentTarget.closest("details")?.removeAttribute("open");
      }}
    >
      <span className={"language-flag flag-" + code} />
      <span>{welcome ? code.toUpperCase() : code === "id" ? "Bahasa Indonesia" : "English"}</span>
      {!welcome && lang === code && <span className="lang-check">✓</span>}
    </button>
  ));
  return welcome ? (
    <div className="welcome-language-grid">{choices}</div>
  ) : (
    <details className="lang lang-dropdown">
      <summary>
        <span className={"language-flag flag-" + lang} />
        {lang.toUpperCase()}
        <span className="lang-chevron" />
      </summary>
      <div className="lang-options">{choices}</div>
    </details>
  );
}
export default function Navbar({ settings }: { settings: SettingsDTO }) {
  const { L } = useLang();
  const [menu, setMenu] = useState(false),
    [search, setSearch] = useState(false),
    [query, setQuery] = useState("");
  useEffect(() => {
    try {
      if (location.pathname !== "/" || location.hash) sessionStorage.setItem("itg_gate_seen", "1");
    } catch {}
  }, []);
  const links = [
    ["top", L("Beranda", "Home")],
    ["rate", "Rate"],
    ["katalog", L("Katalog", "Catalog")],
    ["testimoni", L("Testimoni", "Testimonials")],
    ["faq", "FAQ"],
    ["ulasan", L("Ulasan", "Reviews")],
    ["tentang", L("Tentang", "About")],
  ].map(([key, name]) => (
    <a key={key} href={"/#" + key} onClick={() => setMenu(false)}>
      {name}
    </a>
  ));
  return (
    <header className="topbar">
      <div className="wrap nav">
        <div className="nav-brand">
          <Link href="/#top" className="logo">
            <img src="/world/owner.webp" alt="" />
            <div>
              <strong>
                ITEM<span className="accent">GTI</span>
              </strong>
              <span>GROWTOPIA TRADING</span>
            </div>
          </Link>
          <StoreStatus settings={settings} />
        </div>
        <nav className="navlinks">{links.slice(0, 5)}</nav>
        <div className="rightnav">
          <button className="search-trigger" aria-label={L("Cari", "Search")} onClick={() => setSearch(true)}>
            ⌕
          </button>
          <Languages />
          <a className="btn primary contact" href={waLink(settings.wa)}>
            <img className="wa-icon" src="/world/whatsapp.webp" alt="" />
            <span>{L("Hubungi Kami", "Contact Us")}</span>
          </a>
          <button className="iconbtn menu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            ☰
          </button>
        </div>
      </div>
      <nav className={"mobile-nav " + (menu ? "open" : "")}>{links}</nav>
      {search && (
        <Modal title={L("Pencarian", "Search")} close={() => setSearch(false)}>
          <form className="field" action="/katalog">
            <input
              type="search"
              aria-label="Search"
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn primary">{L("Cari akun", "Search accounts")} →</button>
            <a className="btn secondary" href={"/faq?q=" + encodeURIComponent(query)}>
              {L("Cari di FAQ", "Search FAQ")} →
            </a>
          </form>
        </Modal>
      )}
    </header>
  );
}
