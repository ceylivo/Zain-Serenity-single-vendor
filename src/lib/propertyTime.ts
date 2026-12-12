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

/**
 * Convert a property-local calendar date into real UTC instants.
 * Unlike getPropertyDateBounds (used for canonical date-only booking fields),
 * this is intended for timestamp fields such as createdAt and updatedAt.
 */
export function getPropertyInstantBounds(dateKey: string, timeZone: string): { start: Date; end: Date } {
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(dateKey);
  if (!match) throw new RangeError("A valid YYYY-MM-DD property date is required.");
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
  const canonical = new Date(Date.UTC(year, month - 1, day));
  if (canonical.toISOString().slice(0, 10) !== dateKey) throw new RangeError("A valid YYYY-MM-DD property date is required.");

  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const localMidnightToUtc = (key: string) => {
    const [targetYear, targetMonth, targetDay] = key.split("-").map(Number);
    const targetAsUtc = Date.UTC(targetYear, targetMonth - 1, targetDay);
    let guess = targetAsUtc;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const parts = formatter.formatToParts(new Date(guess));
      const part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((item) => item.type === type)?.value || 0);
      const representedAsUtc = Date.UTC(part("year"), part("month") - 1, part("day"), part("hour"), part("minute"), part("second"));
      const adjustment = targetAsUtc - representedAsUtc;
      if (adjustment === 0) break;
      guess += adjustment;
    }
    return new Date(guess);
  };

  const nextDay = new Date(canonical);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const start = localMidnightToUtc(dateKey);
  const end = localMidnightToUtc(nextDay.toISOString().slice(0, 10));
  return { start, end };
}
