const pad = (n: number) => String(n).padStart(2, "0");

/** Data local de hoje no formato do <input type="date"> (AAAA-MM-DD). */
export function getTodayISO(now: Date = new Date()): string {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

/** Datas ISO (AAAA-MM-DD) podem ser comparadas como texto. */
export function isPastDate(value: string, todayISO: string = getTodayISO()): boolean {
  return value < todayISO;
}

/** "2026-12-05" → "05/12/2026" */
export function formatDateBR(value: string): string {
  if (!isValidISODate(value)) return value;
  const [y, m, d] = value.split("-");
  return `${d}/${m}/${y}`;
}

export function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}
