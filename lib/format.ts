// Helper format & tautan WhatsApp — aman dipakai di server maupun client.

export function rp(n: number): string {
  return "Rp " + Math.round(Number(n) || 0).toLocaleString("id-ID");
}

export function num(n: number): string {
  return Math.round(Number(n) || 0).toLocaleString("id-ID");
}

/** wa "62895385024325" → "0895-3850-24325" */
export function prettyWa(wa: string): string {
  if (!wa || wa.length < 9) return wa;
  return "0" + wa.slice(2, 5) + "-" + wa.slice(5, 9) + "-" + wa.slice(9);
}

export function waLink(wa: string, text?: string): string {
  const base = "https://wa.me/" + wa;
  return text ? base + "?text=" + encodeURIComponent(text) : base;
}
