"use client";

import { useLang } from "@/lib/i18n";
import { waLink } from "@/lib/format";

export default function FloatingWa({ wa }: { wa: string }) {
  const { L } = useLang();
  return (
    <>
      {/* Desktop: pill fixed kanan-bawah */}
      <a
        className="hidden sm:flex hover-md"
        href={waLink(wa)}
        target="_blank"
        rel="noreferrer"
        style={{
          position: "fixed",
          right: 24,
          bottom: 24,
          zIndex: 50,
          alignItems: "center",
          gap: 9,
          padding: "12px 17px",
          borderRadius: 99,
          background: "var(--color-surface)",
          color: "var(--color-accent)",
          border: "1px solid var(--color-accent)",
          boxShadow: "var(--shadow-md)",
          fontFamily: "var(--font-heading),monospace",
          fontSize: 13.5,
        }}
      >
        <img src="/assets/whatsapp.png" alt="" style={{ width: 18, height: 18 }} />
        <span>{L("Chat Kami", "Chat us")}</span>
      </a>

      {/* Mobile: bar sticky bawah */}
      <a
        className="flex sm:hidden"
        href={waLink(wa)}
        target="_blank"
        rel="noreferrer"
        style={{
          position: "sticky",
          bottom: 0,
          zIndex: 45,
          alignItems: "center",
          justifyContent: "center",
          gap: 9,
          padding: 16,
          background: "var(--color-accent-900)",
          color: "var(--color-accent-200)",
          borderTop: "1px solid var(--color-accent)",
          fontFamily: "var(--font-heading),monospace",
          fontSize: 15,
        }}
      >
        <img src="/assets/whatsapp.png" alt="" style={{ width: 19, height: 19 }} />
        <span>{L("Chat itemgti di WhatsApp", "Chat itemgti on WhatsApp")}</span>
      </a>
    </>
  );
}
