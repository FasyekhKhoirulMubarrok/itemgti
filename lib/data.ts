import "server-only";
import { prisma } from "./prisma";
import type {
  AccountDTO,
  FaqDTO,
  HistoryDTO,
  SettingsDTO,
  TestimonialDTO,
} from "./types";

function parseArray(json: string): string[] {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}

export async function getSettings(): Promise<SettingsDTO> {
  const s =
    (await prisma.settings.findUnique({ where: { id: 1 } })) ??
    (await prisma.settings.create({ data: { id: 1 } }));

  const banners = parseArray(s.banners);
  while (banners.length < 5) banners.push("");

  return {
    status: s.status === "offline" ? "offline" : "online",
    hours: s.hours,
    wa: s.wa,
    ig: s.ig,
    chWa: s.chWa,
    chIg: s.chIg,
    promo: s.promo,
    rates: { dlBuy: s.dlBuy, dlSell: s.dlSell, bglBuy: s.bglBuy, bglSell: s.bglSell },
    payments: parseArray(s.payments),
    banners: banners.slice(0, 5),
  };
}

export async function getAccounts(): Promise<AccountDTO[]> {
  const rows = await prisma.account.findMany({
    orderBy: [{ position: "asc" }, { id: "asc" }],
  });
  return rows.map((a) => ({
    id: a.id,
    code: a.code,
    price: a.price,
    status: a.status === "Sold" ? "Sold" : "Ready",
    specs: parseArray(a.specs),
    note: a.note,
    photo: a.photo,
  }));
}

export async function getFaqs(): Promise<FaqDTO[]> {
  const rows = await prisma.faq.findMany({
    orderBy: [{ position: "asc" }, { id: "asc" }],
  });
  return rows.map((f) => ({ id: f.id, q: f.q, a: f.a }));
}

export async function getTestimonials(): Promise<TestimonialDTO[]> {
  const rows = await prisma.testimonial.findMany({
    orderBy: [{ position: "asc" }, { id: "asc" }],
  });
  return rows.map((t) => ({ id: t.id, image: t.image }));
}

export async function getHistory(): Promise<HistoryDTO[]> {
  const rows = await prisma.rateHistory.findMany({
    orderBy: { at: "desc" },
    take: 5,
  });
  return rows.map((h) => ({ at: h.at.toISOString(), what: h.what }));
}
