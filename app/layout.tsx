import type { Metadata } from "next";
import { Inter, Silkscreen } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "itemgti — Jual & Beli DL / BGL Growtopia",
  description:
    "Store terpercaya sejak 2021 — jual & beli DL, BGL, akun Growtopia, midman & jasa take BGL Donation Box. Chat dibalas 1–2 menit.",
  metadataBase: new URL("https://itemgti.example"),
  openGraph: {
    title: "itemgti — Jual & Beli DL / BGL Growtopia",
    description:
      "Store terpercaya sejak 2021. DL, BGL, akun, midman & take Donation Box.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${silkscreen.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
