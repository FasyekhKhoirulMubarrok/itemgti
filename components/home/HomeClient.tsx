"use client";

import { useSyncExternalStore, useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LanguageGate from "./LanguageGate";
import BannerCarousel from "./BannerCarousel";
import Testimonials from "./Testimonials";
import Reviews from "./Reviews";
import type { AccountDTO, FaqDTO, ReviewDTO, SettingsDTO, TestimonialDTO } from "@/lib/types";

import { Trade, Guide } from "./Hero";
import Catalog from "../katalog/Catalog";
import { Questions } from "../faq/FaqClient";
import { waLink } from "@/lib/format";
const subscribe = () => () => {};
function initialGate() {
  try {
    return !location.hash && !sessionStorage.getItem(GATE_KEY);
  } catch {
    return !location.hash;
  }
}
const GATE_KEY = "itg_gate_seen";

export default function HomeClient({
  settings,
  accounts,
  faqs,
  testimonials,
  reviews,
}: {
  settings: SettingsDTO;
  accounts: AccountDTO[];
  faqs: FaqDTO[];
  testimonials: TestimonialDTO[];
  reviews: ReviewDTO[];
}) {
  const { L } = useLang();
  const [sell, setSell] = useState(false);
  const ready = accounts.filter((a) => a.status === "Ready").length;
  const benefits = [
    [
      "✓",
      "Terpercaya Sejak 2021",
      "Trusted Since 2021",
      "Lihat bukti transaksi dan ulasan pelanggan pada kanal resmi kami.",
      "See transaction proof and reviews through our official channels.",
    ],
    [
      "⚡",
      "Respons Cepat",
      "Fast Response",
      "Estimasi balas chat 1–2 menit, dengan proses pengiriman DL/BGL yang cepat.",
      "Estimated 1–2 minute replies and fast DL/BGL processing.",
    ],
    ["◷", "Jam Layanan Panjang", "Extended Service Hours", "", ""],
    [
      "↗",
      "Rate Diperbarui",
      "Updated Rates",
      "Cek rate jual dan beli sebelum melakukan transaksi.",
      "Check current buy and sell rates before a transaction.",
    ],
    [
      "↔",
      "Nego Harga",
      "Negotiable Prices",
      "Untuk transaksi bernominal besar, hubungi tim kami untuk berdiskusi.",
      "Contact our team to discuss prices for large transactions.",
    ],
    [
      "▣",
      "Pembayaran Fleksibel",
      "Flexible Payments",
      "QRIS, e-wallet, bank Indonesia, bank Malaysia, dan crypto.",
      "QRIS, e-wallets, Indonesian and Malaysian banks, and crypto.",
    ],
  ];
  const [entered, setEntered] = useState(false);
  const initial = useSyncExternalStore(subscribe, initialGate, (): boolean | null => null);
  const gate = !entered && initial !== false;
  useEffect(() => {
    if (!gate && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [gate]);
  function enter(page: string) {
    try {
      sessionStorage.setItem(GATE_KEY, "1");
    } catch {}
    if (page === "catalog") location.assign("/katalog");
    else setEntered(true);
  }
  return (
    <div className="store">
      {initial && gate && <LanguageGate settings={settings} enter={enter} />}
      <div id="siteShell" hidden={gate}>
        <Navbar settings={settings} />
        <main className="page current" id="page-home">
          <div id="top"></div>
          <div className="wrap">
            <div className="community">
              <div className="community-intro">
                <span className="icon">◎</span>
                <div>
                  <strong>{L("Komunitas Resmi ItemGTI", "Official ItemGTI community")}</strong>
                  <span>
                    {L("Update rate dan info langsung dari kami", "Rate updates and information directly from us")}
                  </span>
                </div>
              </div>
              <div className="social-list">
                <a href={settings.chWa} className="social-link" target="_blank" rel="noopener">
                  <img src="/world/whatsapp.webp" alt="" />{" "}
                  <span>{L("Saluran WhatsApp", "WhatsApp Channel")}</span>
                  <span className="social-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a href={settings.chIg} className="social-link" target="_blank" rel="noopener">
                  <img src="/world/instagram.webp" alt="" />{" "}
                  <span>{L("Saluran Instagram", "Instagram Channel")}</span>
                  <span className="social-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a
                  className="social-link discord-link"
                  href={waLink(settings.wa, "Halo ItemGTI, boleh minta undangan Discord?")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/world/discord.svg" alt="" />
                  {L("Minta link Discord", "Ask for Discord invite")} ↗
                </a>
              </div>
            </div>
          </div>
          <section className="hero" id="rate">
            <div className="hero-scenery" aria-hidden="true">
              <img src="/world/cloud.webp" className="world-cloud cloud-left" alt="" />
              <img src="/world/cloud-alt.webp" className="world-cloud cloud-right" alt="" />
              <img src="/world/tree.webp" className="world-tree tree-left" alt="" />
              <img src="/world/tree.webp" className="world-tree tree-right" alt="" />
              <span className="pixel-glint glint-one"></span>
              <span className="pixel-glint glint-two"></span>
              <span className="pixel-glint glint-three"></span>
            </div>
            <div className="wrap">
              <div className="hero-layout">
                <div className="trade-hero">
                  <div className="hero-kicker">
                    <span className="dot hours-dot" />
                    <span>
                      {L("Jam layanan", "Service hours")} {settings.hours}
                    </span>
                  </div>
                  <h1 tabIndex={-1}>
                    <span>{L("Jual & Beli DL / BGL", "Trade DL & BGL")}</span>
                    <br />
                    <span className="accent">Growtopia.</span>
                  </h1>
                  <p>
                    {L(
                      "Transaksi langsung dengan tim kami. Respons cepat, pembayaran fleksibel, tanpa minimal transaksi.",
                      "Trade directly with our team. Fast response, flexible payment methods and no minimum transaction.",
                    )}
                  </p>
                  <Trade settings={settings} sell={sell} setSell={setSell} />

                  <div className="quicklinks">
                    <a href={"/#katalog"} className="quick">
                      <span className="icon green shop-icon">
                        <img src="/world/shop-small.webp" alt="" />
                      </span>
                      <span>{L("Katalog Akun", "Account Catalog")}</span>
                      <span>›</span>
                    </a>
                    <a
                      href={waLink(settings.wa, "Halo ItemGTI, saya mau take BGL Donation Box")}
                      target="_blank"
                      rel="noreferrer"
                      className="quick"
                    >
                      <span className="icon">◈</span>
                      <span>Take BGL Donation Box</span>
                      <span>›</span>
                    </a>
                    <a
                      href={waLink(settings.wa, "Halo ItemGTI, saya perlu jasa midman")}
                      target="_blank"
                      rel="noreferrer"
                      className="quick"
                    >
                      <span className="icon purple">↔</span>
                      <span>{L("Jasa Midman", "Midman Service")}</span>
                      <span>›</span>
                    </a>
                  </div>
                </div>
                <Guide setSell={setSell} />
              </div>
              <div className="trust-row">
                <div className="trust">
                  <strong>{ready}</strong>
                  <span>{L("Akun ready", "Available accounts")}</span>
                </div>
                <div className="trust">
                  <strong>2021</strong>
                  <span>{L("Tahun berdiri", "Established")}</span>
                </div>
                <div className="trust">
                  <strong>1–2 {L("mnt", "min")}</strong>
                  <span>{L("Estimasi respons chat", "Chat response estimate")}</span>
                </div>
              </div>
            </div>
          </section>
          <BannerCarousel settings={settings} />
          <section className="section world-zone zone-market" id="katalog">
            <div className="zone-landscape" aria-hidden="true">
              <img
                src="/world/cloud.webp"
                className="zone-sprite zone-cloud cloud-high"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/cloud-alt.webp"
                className="zone-sprite zone-cloud cloud-low"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/tree.webp"
                className="zone-sprite zone-tree tree-edge-left"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/tree.webp"
                className="zone-sprite zone-tree tree-edge-right"
                alt=""
                aria-hidden="true"
              />
            </div>
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">{L("Katalog akun", "Official account catalog")}</div>
                  <h2>{L("Temukan Akun Growtopia.", "Find your Growtopia account.")}</h2>
                  <p>
                    {L(
                      "Pilih akun, lihat detailnya, dan hubungi langsung tim kami.",
                      "Choose from the catalog, check account details, and contact our team.",
                    )}
                  </p>
                </div>
                <a href={"/katalog"} className="btn secondary">
                  {L("Lihat Semua Akun →", "View All Accounts →")}
                </a>
              </div>
              <Catalog accounts={accounts} settings={settings} teaser />
            </div>
          </section>
          <section className="section world-zone zone-grove" id="kenapa">
            <div className="zone-landscape" aria-hidden="true">
              <img
                src="/world/tree.webp"
                className="zone-sprite zone-tree tree-grove-left"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/tree.webp"
                className="zone-sprite zone-tree tree-grove-right"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/cloud.webp"
                className="zone-sprite zone-cloud cloud-high"
                alt=""
                aria-hidden="true"
              />
            </div>
            <div className="wrap">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">{L("Kenapa ItemGTI", "Why ItemGTI")}</div>
                  <h2>{L("Transaksi Lebih Tenang.", "Trade with confidence.")}</h2>
                </div>
              </div>
              <div className="benefits" id="benefitGrid">
                {benefits.map(([icon, id, en, desc, translation], i) => (
                  <article className="panel benefit" key={id}>
                    <span className={"icon " + ["green", "", "purple", "amber", "", "green"][i]}>{icon}</span>
                    <div>
                      <h3>{L(id, en)}</h3>
                      <p>
                        {i === 2 ? settings.hours : i === 5 ? settings.payments.join(" · ") : L(desc, translation)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section className="section world-zone zone-sunset" id="testimoni">
            <div className="zone-landscape" aria-hidden="true">
              <img
                src="/world/cloud-alt.webp"
                className="zone-sprite zone-cloud cloud-sunset"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/tree.webp"
                className="zone-sprite zone-tree tree-edge-left"
                alt=""
                aria-hidden="true"
              />
              <span className="zone-stars"></span>
              <span className="zone-stars stars-alt"></span>
            </div>
            <Testimonials testimonials={testimonials} settings={settings} />
          </section>
          <section className="section world-zone zone-night" id="ulasan">
            <div className="zone-landscape" aria-hidden="true">
              <img
                src="/world/cloud.webp"
                className="zone-sprite zone-cloud cloud-night"
                alt=""
                aria-hidden="true"
              />
              <span className="zone-stars"></span>
              <span className="zone-stars stars-alt"></span>
            </div>
            <Reviews reviews={reviews} />
          </section>
          <section className="section world-zone zone-meadow" id="faq">
            <div className="zone-landscape" aria-hidden="true">
              <img
                src="/world/cloud.webp"
                className="zone-sprite zone-cloud cloud-low"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/tree.webp"
                className="zone-sprite zone-tree tree-edge-right"
                alt=""
                aria-hidden="true"
              />
            </div>
            <div className="wrap faq-layout">
              <div>
                <div className="eyebrow">FAQ</div>
                <h2>{L("Pertanyaan yang Sering Ditanyakan.", "Frequently asked questions.")}</h2>
                <p>
                  {L("Temukan jawaban sebelum kamu melakukan transaksi.", "Find the answers before you trade.")}
                </p>
                <a href={"/faq"} className="btn secondary">
                  {L("Lihat Semua FAQ →", "All Questions →")}
                </a>
              </div>
              <Questions faqs={faqs.slice(0, 4)} />
            </div>
          </section>
          <section className="section world-zone zone-workshop" id="tentang">
            <div className="zone-landscape" aria-hidden="true">
              <img src="/world/shop-small.webp" className="zone-sprite zone-stall" alt="" aria-hidden="true" />
              <img
                src="/world/tree.webp"
                className="zone-sprite zone-tree tree-edge-left"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/world/cloud-alt.webp"
                className="zone-sprite zone-cloud cloud-high"
                alt=""
                aria-hidden="true"
              />
            </div>
            <div className="wrap about">
              <div>
                <div className="eyebrow">{L("Tentang ItemGTI", "About ItemGTI")}</div>
                <h2>
                  {L("Jalur Langsung ke Tim Kami, Tanpa Perantara.", "Directly with our team, no middleman.")}
                </h2>
                <p>
                  {L(
                    "ItemGTI merupakan layanan digital untuk kebutuhan jual beli DL & BGL, akun Growtopia, dan layanan terkait Growtopia. Website ini adalah pusat informasi dan jalur resmi untuk menghubungi tim kami.",
                    "ItemGTI is a digital service for buying and selling DL & BGL, Growtopia accounts and other Growtopia-related services. This website is the official information hub and contact point for our team.",
                  )}
                </p>
                <div className="row">
                  <a
                    href={waLink(settings.wa, "Halo ItemGTI")}
                    target="_blank"
                    rel="noreferrer"
                    className="btn primary"
                  >
                    <img src="/world/whatsapp.webp" className="wa-icon" alt="" />
                    WhatsApp
                  </a>
                  <a
                    href={"https://instagram.com/" + settings.ig}
                    className="btn secondary"
                    target="_blank"
                    rel="noopener"
                  >
                    <img src="/world/instagram.webp" className="wa-icon" alt="" />
                    Instagram
                  </a>
                </div>
              </div>
              <div className="about-photo">
                <img src="/world/owner.webp" alt="Foto ItemGTI" />
                <div className="about-details">
                  <div>
                    <span>{L("Jam Operasional", "Service hours")}</span>
                    <strong>{settings.hours}</strong>
                  </div>
                  <div>
                    <span>{L("Berdiri", "Established")}</span>
                    <strong>2021</strong>
                  </div>
                  <div>
                    <span>{L("Pembayaran", "Payments")}</span>
                    <strong>{settings.payments.join(" · ")}</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div className="wrap">
            <div className="cta">
              <div>
                <h2>{L("Siap Melakukan Transaksi?", "Ready to trade?")}</h2>
                <p>
                  {L(
                    "Tidak ada minimal transaksi. Customer baru sangat kami terima.",
                    "No minimum transactions. New customers are always welcome.",
                  )}
                </p>
              </div>
              <a
                href={waLink(settings.wa, "Halo ItemGTI")}
                target="_blank"
                rel="noreferrer"
                className="btn primary"
              >
                <img src="/world/whatsapp.webp" className="wa-icon" alt="" />
                <span>{L("Chat WhatsApp", "Chat WhatsApp")}</span> →
              </a>
            </div>
          </div>
        </main>
        <Footer settings={settings} />
      </div>
    </div>
  );
}
