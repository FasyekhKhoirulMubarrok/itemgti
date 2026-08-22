// Daftar layanan yang bisa diulas. Dipakai bersama oleh form publik,
// validasi API, dan panel admin — jadi satu sumber kebenaran.
export const REVIEW_SERVICES = [
  "Jual DL",
  "Beli DL",
  "Jual BGL",
  "Beli BGL",
  "Akun Growtopia",
  "Jasa Take BGL Donation Box",
  "Midman",
] as const;

export function isValidService(v: string): boolean {
  return (REVIEW_SERVICES as readonly string[]).includes(v);
}
