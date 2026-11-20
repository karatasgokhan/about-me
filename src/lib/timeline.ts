/** Months since year 0 for a "YYYY-MM" string. */
export function toMonths(ym: string): number {
  const [year, month] = ym.split("-").map(Number);
  return year * 12 + (month - 1);
}

export function toYM(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function wholeYearsBetween(start: string, end: string): number {
  return Math.floor((toMonths(end) - toMonths(start)) / 12);
}

export function formatPeriod(
  locale: string,
  start: string,
  end: string | null,
  ongoingLabel: string,
  yearsOnly = false,
): string {
  const format = (ym: string) => {
    if (yearsOnly) return ym.slice(0, 4);
    const [year, month] = ym.split("-").map(Number);
    return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(
      new Date(Date.UTC(year, month - 1, 15)),
    );
  };
  return `${format(start)} – ${end ? format(end) : ongoingLabel}`;
}
