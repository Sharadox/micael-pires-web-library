import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

const REGION = { en: "en-US", pt: "pt-PT" } as const;

/**
 * A `yyyy-mm-dd` date in words, in the reader's language, without any time zone shift.
 *
 * @example
 * dateText("2026-12-28", "en"); // "Monday, December 28, 2026"
 * dateText("2026-12-28", "pt", { day: "numeric", month: "short" }); // "28/12"…
 */
export function dateText(
  date: string,
  locale: HealthLocale,
  options: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" },
): string {
  const [year, month, day] = date.split("-").map(Number) as [number, number, number];
  return new Intl.DateTimeFormat(REGION[locale], { ...options, timeZone: "UTC" }).format(
    Date.UTC(year, month - 1, day),
  );
}
