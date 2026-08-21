"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { num, rp } from "@/lib/format";
import type { AccountDTO, SettingsDTO } from "@/lib/types";

export default function CatalogTeaser({
  accounts,
  settings,
}: {
  accounts: AccountDTO[];
  settings: SettingsDTO;
}) {
  const { L } = useLang();
  const teaser = accounts.slice(0, 3);

  return (
    <section id="katalog" style={{ padding: "80px 0 0" }}>
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, flexWrap: "wrap", marginBottom: 22 }}>
        <div>
          <h6 style={{ color: "var(--color-accent)", margin: "0 0 12px" }}>{L("Katalog Akun Ready", "Account catalogue")}</h6>
          <h2 style={{ margin: 0, fontSize: 22 }}>{L("Sebagian akun yang ready sekarang.", "Some of the accounts ready now.")}</h2>
        </div>
        <Link className="btn btn-secondary" href="/katalog">
          {L("Lihat semua akun →", "See all accounts →")}
        </Link>
      </div>
      <div className="grid-cat">
        {teaser.map((a) => {
          const dl = Math.round(a.price / settings.rates.dlBuy);
          return (
            <Link
              key={a.id}
              href="/katalog"
              className="hover-md"
              style={{
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                background: "var(--color-surface)",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                color: "var(--color-text)",
              }}
            >
              <div style={{ position: "relative", height: 196 }}>
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "#101a2a",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundImage: `url("${a.photo || "/assets/account-placeholder.jpeg"}")`,
                  }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,#121c2e 4%,transparent 58%)" }} />
                <div style={{ position: "absolute", left: 12, top: 12 }}>
                  <span className={a.status === "Ready" ? "tag tag-accent" : "tag tag-neutral"} style={{ whiteSpace: "nowrap" }}>
                    {a.status === "Ready" ? "Ready ✅" : "Sold"}
                  </span>
                </div>
                <div style={{ position: "absolute", left: 13, bottom: 9, fontFamily: "Silkscreen,monospace", fontSize: 22 }}>{a.code}</div>
              </div>
              <div style={{ padding: "14px 15px 15px", display: "flex", alignItems: "end", justifyContent: "space-between", gap: 10 }}>
                <div>
                  <div style={{ fontFamily: "var(--font-heading),monospace", fontSize: 19 }}>{rp(a.price)}</div>
                  <div style={{ fontSize: 10.5, color: "color-mix(in srgb,var(--color-text) 48%,transparent)" }}>
                    {L("atau ", "or ")}
                    {num(dl)} DL · can less
                  </div>
                </div>
                <span style={{ fontSize: 12, color: "var(--color-accent)" }}>{L("Detail →", "Detail →")}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
