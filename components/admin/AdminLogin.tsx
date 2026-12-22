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
    <div className="dashboard">
      <div className="login">
        <form
          className="login-card"
          onSubmit={(e) => {
            e.preventDefault();
            if (!busy) login();
          }}
        >
          <div className="brand">
            <img src="/world/owner.webp" alt="" />
            <div>
              <strong>
                ITEM<span>GTI</span>
              </strong>
              <small>Admin</small>
            </div>
          </div>
          <h1>Masuk dulu.</h1>
          <label className="field">
            Kata sandi
            <input
              type="password"
              autoComplete="current-password"
              required
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
          </label>
          {error && (
            <p role="alert" className="login-error">
              Gagal masuk. Periksa kata sandi atau koneksi.
            </p>
          )}
          <button className="btn primary" disabled={busy}>
            {busy ? "Memeriksa…" : "Masuk →"}
          </button>
          <Link href="/">← Kembali ke website</Link>
        </form>
      </div>
    </div>
  );
}
