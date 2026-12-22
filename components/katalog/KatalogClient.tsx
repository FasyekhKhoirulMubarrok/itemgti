"use client";
import Link from "next/link";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { useLang } from "@/lib/i18n";
import type { AccountDTO, SettingsDTO } from "@/lib/types";
import Catalog from "./Catalog";
export default function KatalogClient({ accounts, settings }: { accounts: AccountDTO[]; settings: SettingsDTO }) {
  const { L } = useLang();
  return (
    <div className="store">
      <Navbar settings={settings} />
      <main className="page current subpage" id="page-catalog">
        <div className="wrap">
          <Link className="back" href="/#top">
            ← {L("Kembali ke halaman utama", "Back to homepage")}
          </Link>
          <div className="eyebrow">{L("Katalog Akun", "Account catalog")}</div>
          <h1>{L("Semua Akun Growtopia.", "Explore All Accounts.")}</h1>
          <p>
            {L(
              "Cari kode akun, filter status ketersediaan, dan lihat spesifikasi lengkap.",
              "Search the account code, filter by availability and check the details.",
            )}
          </p>
          <Catalog accounts={accounts} settings={settings} />
        </div>
      </main>
      <Footer settings={settings} />
    </div>
  );
}
