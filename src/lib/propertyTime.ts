export function getPropertyDateKey(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value || "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

/** Booking check-in/check-out values are stored as canonical date-only UTC midnights. */
export function getPropertyDateBounds(date: Date, timeZone: string): { start: Date; end: Date; dateKey: string } {
  const dateKey = getPropertyDateKey(date, timeZone);
  const start = new Date(`${dateKey}T00:00:00.000Z`);
  return { start, end: new Date(start.getTime() + 86_400_000), dateKey };
}
