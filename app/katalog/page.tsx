import type { Metadata } from "next";
import { getAccounts, getSettings } from "@/lib/data";
import KatalogClient from "@/components/katalog/KatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog Akun — itemgti",
  description: "Daftar akun Growtopia ready. Harga bisa less, bisa tuker tambah.",
};

export default async function KatalogPage() {
  const [settings, accounts] = await Promise.all([getSettings(), getAccounts()]);
  return <KatalogClient settings={settings} accounts={accounts} />;
}
