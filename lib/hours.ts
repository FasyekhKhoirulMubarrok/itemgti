export function schedule(hours: string) {
  const match = hours
    .trim()
    .match(/^([01]?\d|2[0-3])[:.]([0-5]\d)\s*[-–—]\s*([01]?\d|2[0-3])[:.]([0-5]\d)(?:\s*WIB)?$/i);
  if (!match) return null;
  const [, h, m, end, min] = match.map(Number);
  const start = h * 60 + m,
    stop = end * 60 + min;
  return start === stop ? null : { start, stop };
}
export function isOpen(hours: string, date: Date) {
  const range = schedule(hours);
  if (!range) return false;
  const now = new Date(date.getTime() + 7 * 3600000);
  const minute = now.getUTCHours() * 60 + now.getUTCMinutes();
  const { start, stop } = range;
  return start < stop ? minute >= start && minute < stop : minute >= start || minute < stop;
}
