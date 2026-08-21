import type { Metadata } from "next";
import { getFaqs, getSettings } from "@/lib/data";
import FaqClient from "@/components/faq/FaqClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQ — itemgti",
  description: "Pertanyaan yang sering ditanya soal jual beli DL, BGL, dan akun Growtopia di itemgti.",
};

export default async function FaqPage() {
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs()]);
  return <FaqClient settings={settings} faqs={faqs} />;
}
