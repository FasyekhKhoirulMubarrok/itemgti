"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Lang = "id" | "en";

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Pilih string sesuai bahasa aktif: L("teks id", "english text"). */
  L: (id: string, en: string) => string;
};

const Ctx = createContext<LangCtx | null>(null);

const STORAGE_KEY = "itg_lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  // Muat preferensi tersimpan setelah mount (hindari mismatch SSR).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === "id" || saved === "en") setLangState(saved);
    } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
      document.cookie = `${STORAGE_KEY}=${l};path=/;max-age=31536000;samesite=lax`;
    } catch {}
    document.documentElement.lang = l;
  }, []);

  const L = useCallback((id: string, en: string) => (lang === "en" ? en : id), [lang]);

  return <Ctx.Provider value={{ lang, setLang, L }}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang harus dipakai di dalam <LangProvider>");
  return ctx;
}
