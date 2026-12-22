import { schedule } from "@/lib/hours";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isLoggedIn } from "@/lib/auth";

export const runtime = "nodejs";

type Payload = {
  settings: {
    status: string;
    hours: string;
    wa: string;
    ig: string;
    chWa: string;
    chIg: string;
    promo: string;
    rates: { dlBuy: number; dlSell: number; bglBuy: number; bglSell: number };
    payments: string[];
    banners: string[];
  };
  accounts: {
    code: string;
    price: number;
    status: string;
    specs: string[];
    note: string;
    photo: string | null;
  }[];
  faqs: { q: string; a: string }[];
  testimonials: { image: string }[];
};

const int = (v: unknown) => Math.max(0, Math.round(Number(v) || 0));
const str = (v: unknown) => String(v ?? "");

function rateDiff(
  prev: { dlBuy: number; dlSell: number; bglBuy: number; bglSell: number },
  next: { dlBuy: number; dlSell: number; bglBuy: number; bglSell: number },
): string | null {
  const bits: string[] = [];
  if (prev.dlBuy !== next.dlBuy) bits.push(`DL beli ${prev.dlBuy} → ${next.dlBuy}`);
  if (prev.dlSell !== next.dlSell) bits.push(`DL jual ${prev.dlSell} → ${next.dlSell}`);
  if (prev.bglBuy !== next.bglBuy) bits.push(`BGL beli ${prev.bglBuy} → ${next.bglBuy}`);
  if (prev.bglSell !== next.bglSell) bits.push(`BGL jual ${prev.bglSell} → ${next.bglSell}`);
  return bits.length ? bits.join(" · ") : null;
}

export async function POST(req: Request) {
  if (!(await isLoggedIn())) {
    return NextResponse.json({ error: "Tidak diizinkan." }, { status: 401 });
  }

  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const s = body.settings;
  if (
    !s ||
    !schedule(String(s.hours)) ||
    !s.rates ||
    ![s.rates.dlBuy, s.rates.dlSell, s.rates.bglBuy, s.rates.bglSell].every(
      (n) => Number.isSafeInteger(n) && n >= 0 && n <= 2147483647,
    ) ||
    ![body.accounts, body.faqs, body.testimonials, s.payments, s.banners].every(Array.isArray) ||
    body.accounts.some((a) => !a.code?.trim() || !Number.isSafeInteger(a.price) || a.price < 0) ||
    new Set(body.accounts.map((a) => a.code.trim())).size !== body.accounts.length ||
    [s.chWa, s.chIg].some((url) => url && !/^https:\/\//i.test(url))
  )
    return NextResponse.json({ error: "Periksa jam WIB, harga, kode akun unik dan URL HTTPS." }, { status: 400 });
  const rates = {
    dlBuy: int(s.rates.dlBuy),
    dlSell: int(s.rates.dlSell),
    bglBuy: int(s.rates.bglBuy),
    bglSell: int(s.rates.bglSell),
  };
  const payments = (s.payments || [])
    .map(str)
    .map((x) => x.trim())
    .filter(Boolean);
  const banners = Array.from({ length: 5 }, (_, i) => str(s.banners?.[i] || ""));

  const prev = await prisma.settings.findUnique({ where: { id: 1 } });
  const diff = prev ? rateDiff(prev, rates) : null;

  await prisma.$transaction(async (tx) => {
    await tx.settings.upsert({
      where: { id: 1 },
      update: {
        status: s.status === "offline" ? "offline" : "online",
        hours: str(s.hours),
        wa: str(s.wa).replace(/[^0-9]/g, ""),
        ig: str(s.ig).replace(/[@\s]/g, ""),
        chWa: str(s.chWa),
        chIg: str(s.chIg),
        promo: str(s.promo),
        ...rates,
        payments: JSON.stringify(payments),
        banners: JSON.stringify(banners),
      },
      create: {
        id: 1,
        status: s.status === "offline" ? "offline" : "online",
        hours: str(s.hours),
        wa: str(s.wa).replace(/[^0-9]/g, ""),
        ig: str(s.ig).replace(/[@\s]/g, ""),
        chWa: str(s.chWa),
        chIg: str(s.chIg),
        promo: str(s.promo),
        ...rates,
        payments: JSON.stringify(payments),
        banners: JSON.stringify(banners),
      },
    });

    if (diff) {
      await tx.rateHistory.create({ data: { what: diff } });
      // Simpan hanya 5 terbaru.
      const old = await tx.rateHistory.findMany({ orderBy: { at: "desc" }, skip: 5, select: { id: true } });
      if (old.length) await tx.rateHistory.deleteMany({ where: { id: { in: old.map((o) => o.id) } } });
    }

    // Replace penuh: akun
    await tx.account.deleteMany();
    if (body.accounts?.length) {
      await tx.account.createMany({
        data: body.accounts.map((a, i) => ({
          code: str(a.code) || `A${7000 + i}`,
          price: int(a.price),
          status: a.status === "Sold" ? "Sold" : "Ready",
          specs: JSON.stringify(
            (a.specs || [])
              .map(str)
              .map((x) => x.trim())
              .filter(Boolean),
          ),
          note: str(a.note),
          photo: a.photo ? str(a.photo) : null,
          position: i,
        })),
      });
    }

    // Replace penuh: FAQ
    await tx.faq.deleteMany();
    if (body.faqs?.length) {
      await tx.faq.createMany({
        data: body.faqs.map((f, i) => ({ q: str(f.q), a: str(f.a), position: i })),
      });
    }

    // Replace penuh: testimoni
    await tx.testimonial.deleteMany();
    if (body.testimonials?.length) {
      await tx.testimonial.createMany({
        data: body.testimonials.map((t, i) => ({ image: str(t.image), position: i })),
      });
    }
  });

  return NextResponse.json({ ok: true });
}
