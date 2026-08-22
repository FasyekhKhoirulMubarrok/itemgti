"use client";

import { useEffect, useState } from "react";
import { useLang, type Lang } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWa from "@/components/FloatingWa";
import LanguageGate from "./LanguageGate";
import Hero from "./Hero";
import BannerCarousel from "./BannerCarousel";
import RateCalculator from "./RateCalculator";
import WhyUs from "./WhyUs";
import Steps from "./Steps";
import CatalogTeaser from "./CatalogTeaser";
import Testimonials from "./Testimonials";
import Reviews from "./Reviews";
import Channels from "./Channels";
import FaqTeaser from "./FaqTeaser";
import About from "./About";
import Cta from "./Cta";
import type {
  AccountDTO,
  FaqDTO,
  ReviewDTO,
  SettingsDTO,
  TestimonialDTO,
} from "@/lib/types";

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
  const { setLang } = useLang();
  const [gateOpen, setGateOpen] = useState(false);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem(GATE_KEY)) setGateOpen(true);
    } catch {}
  }, []);

  const pick = (l: Lang) => {
    setLang(l);
    try {
      sessionStorage.setItem(GATE_KEY, "1");
    } catch {}
    setGateOpen(false);
  };

  return (
    <>
      {gateOpen && <LanguageGate onPick={pick} />}
      <Navbar settings={settings} home />
      <Hero settings={settings} />
      <main className="container-x">
        <BannerCarousel settings={settings} />
        <RateCalculator settings={settings} />
        <WhyUs />
        <Steps />
        <CatalogTeaser accounts={accounts} settings={settings} />
        <Testimonials settings={settings} testimonials={testimonials} />
        <Reviews reviews={reviews} />
        <Channels settings={settings} />
        <FaqTeaser faqs={faqs} />
        <About settings={settings} />
        <Cta settings={settings} />
        <Footer settings={settings} />
      </main>
      <FloatingWa wa={settings.wa} />
    </>
  );
}
