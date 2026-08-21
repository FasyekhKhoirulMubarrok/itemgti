"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function login() {
    setBusy(true);
    setError(false);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      if (res.ok) {
        router.refresh();
      } else {
        setError(true);
        setBusy(false);
      }
    } catch {
      setError(true);
      setBusy(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 32,
        background: "radial-gradient(120% 90% at 12% 0%, #1c4a63 0%, #121c2e 55%, #0d1524 100%)",
      }}
    >
      <div style={{ width: "min(400px,100%)", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 10 }}>
          <img src="/assets/owner.jpeg" alt="" style={{ width: 32, height: 32, borderRadius: 4, objectFit: "cover", objectPosition: "50% 40%" }} />
          <span style={{ fontFamily: "Silkscreen,monospace", fontSize: 15, textTransform: "uppercase" }}>itemgti admin</span>
        </div>
        <h1 style={{ fontSize: 26, margin: "0 0 2px" }}>Masuk dulu</h1>
        <p style={{ margin: "0 0 6px", fontSize: 13, color: "color-mix(in srgb,var(--color-text) 60%,transparent)" }}>
          Halaman ini khusus admin. Semua perubahan tersimpan di database.
        </p>
        <div className="field">
          <label>Password</label>
          <input
            className="input"
            type="password"
            value={pw}
            autoFocus
            onChange={(e) => {
              setPw(e.target.value);
              setError(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") login();
            }}
            placeholder="••••••••••"
          />
        </div>
        {error && <div style={{ fontSize: 12, color: "var(--color-danger)" }}>Password salah, coba lagi.</div>}
        <button className="btn btn-primary btn-block" onClick={login} disabled={busy} style={{ padding: 12 }}>
          {busy ? "Memeriksa…" : "Masuk"}
        </button>
        <Link href="/" style={{ fontSize: 12, textAlign: "center" }}>
          ← Kembali ke website
        </Link>
      </div>
    </div>
  );
}
