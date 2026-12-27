import { twoDigits } from "@sharadox/web-library/text/two-digit";

/**
 * The device's own calendar date (its time zone), as `yyyy-mm-dd`: what "today" means for the records.
 *
 * @example
 * localDate(new Date(2026, 11, 27)); // "2026-12-27"
 */
export function localDate(now: Date = new Date()): string {
  return `${now.getFullYear()}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`;
}
