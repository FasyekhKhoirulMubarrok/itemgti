// Tipe data yang dikirim dari server ke client component (sudah plain/serializable).

export type Rates = {
  dlBuy: number;
  dlSell: number;
  bglBuy: number;
  bglSell: number;
};

export type SettingsDTO = {
  status: "online" | "offline";
  hours: string;
  wa: string;
  ig: string;
  chWa: string;
  chIg: string;
  promo: string;
  rates: Rates;
  payments: string[];
  banners: string[]; // panjang 5
};

export type AccountDTO = {
  id: number;
  code: string;
  price: number;
  status: "Ready" | "Sold";
  specs: string[];
  note: string;
  photo: string | null;
};

export type FaqDTO = {
  id: number;
  q: string;
  a: string;
};

export type TestimonialDTO = {
  id: number;
  image: string;
};

export type HistoryDTO = {
  at: string; // ISO
  what: string;
};

export type ReviewDTO = {
  id: number;
  name: string;
  rating: number; // 1..5
  service: string;
  comment: string;
  status: "pending" | "approved";
  createdAt: string; // ISO
};
