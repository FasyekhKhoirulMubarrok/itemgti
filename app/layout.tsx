import type { Metadata } from "next";
import "./globals.css";
import "./store.css";
import "./dashboard.css";
import { LangProvider } from "@/lib/i18n";
export const metadata: Metadata = {
  title: "itemgti — Jual & Beli DL / BGL Growtopia",
  description:
    "Store terpercaya sejak 2021 — jual & beli DL, BGL, akun Growtopia, midman & jasa take BGL Donation Box. Chat dibalas 1–2 menit.",
  metadataBase: new URL("https://itemgti.com"),
  openGraph: {
    title: "itemgti — Jual & Beli DL / BGL Growtopia",
    description: "Store terpercaya sejak 2021. DL, BGL, akun, midman & take Donation Box.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
