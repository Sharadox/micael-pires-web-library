import { twoDigits } from "@sharadox/web-library/text/two-digit";

/**
 * A duration as `m:ss`, or `h:mm:ss` from an hour.
 *
 * @example
 * durationText(605); // "10:05"
 */
export function durationText(seconds: number): string {
  const whole = Math.round(seconds);
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const rest = twoDigits(whole % 60);
  return hours > 0 ? `${hours}:${twoDigits(minutes)}:${rest}` : `${minutes}:${rest}`;
}

/**
 * A running pace, minutes and seconds per kilometer; "–" without a distance.
 *
 * @example
 * paceText(3000, 1200); // "6:40"
 */
export function paceText(meters: number, seconds: number): string {
  return meters > 0 ? durationText((seconds * 1000) / meters) : "–";
}
