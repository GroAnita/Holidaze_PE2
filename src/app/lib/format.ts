// nb-NO format with a space between thousands: 1 500 NOK
export function formatPrice(amount: number) {
  return `${new Intl.NumberFormat("nb-NO").format(amount)} NOK`;
}

// First to letters of username when no avatar.
export function getInitials(name: string) {
  return name.slice(0, 2).toUpperCase();
}

// The API stores dates as UTC midnight
// Keeps only the date part and read it as local midnight, so the day doesnt
// shift to the day before in time zones behind UTC
export function toLocalDate(isoString: string) {
  return new Date(`${isoString.slice(0, 10)}T00:00`);
}

export function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Math.round since the day can be 23 or 25 hours when the clocks change due to daylight saving time
export function nightsBetween(fromIso: string, toIso: string) {
  const ms = toLocalDate(toIso).getTime() - toLocalDate(fromIso).getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function pluralize(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

// Build "YYYY-MM-DD" from the local date. Not toISOString(), wich converts
// to UTC and gave the day before.
export function toApiDate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
