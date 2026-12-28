import { createMoney } from "@sharadox/money-web-library/money";
import { formatMoney } from "@sharadox/money-web-library/money-format";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

const REGION = { en: "en-US", pt: "pt-PT" } as const;

/** How the record names places, where a plain capital at each word would be wrong. */
const PLACE_NAMES: Readonly<Record<string, string>> = {
  etoro: "eToro",
  metamask: "MetaMask",
  "old-metamask": "Old MetaMask",
};

/**
 * Whole cents as euros in the reader's way, exactly; with `sign`, a gain gets its plus; `compact` rounds to a
 * short form for a chart's labels ("€10.8K").
 *
 * @example
 * euroText(1431177, "en"); // "€14,311.77"
 * euroText(716177, "en", { sign: true }); // "+€7,161.77"
 */
export function euroText(
  cents: number,
  locale: HealthLocale,
  { sign = false, compact = false }: { sign?: boolean; compact?: boolean } = {},
): string {
  return formatMoney(createMoney(cents, "EUR"), REGION[locale], {
    ...(sign ? { signDisplay: "exceptZero" } : {}),
    ...(compact ? { notation: "compact", maximumFractionDigits: 1 } : {}),
  });
}

/**
 * A decimal quantity exactly as written (never through a float), grouped in the reader's way.
 *
 * @example
 * quantityText("12000000", "en"); // "12,000,000"
 */
export function quantityText(text: string, locale: HealthLocale): string {
  return new Intl.NumberFormat(REGION[locale], { maximumFractionDigits: 20 }).format(
    text as unknown as number, // Intl reads a decimal text exactly
  );
}

/**
 * A price per unit in euros, with at least the cents and as many digits as a tiny price needs.
 *
 * @example
 * priceText("80000.5", "en"); // "€80,000.50"
 */
export function priceText(text: string, locale: HealthLocale): string {
  return new Intl.NumberFormat(REGION[locale], {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumSignificantDigits: 21,
    maximumFractionDigits: 20,
    roundingPriority: "morePrecision",
  } as Intl.NumberFormatOptions).format(text as unknown as number);
}

/**
 * A share in basis points as a percentage.
 *
 * @example
 * shareText(4707, "en"); // "47.07%"
 */
export function shareText(basisPoints: number, locale: HealthLocale): string {
  return new Intl.NumberFormat(REGION[locale], { style: "percent", maximumFractionDigits: 2 }).format(
    basisPoints / 10_000,
  );
}

/**
 * A moment (milliseconds since 1970) as a short date and time.
 *
 * @example
 * timeText(Date.now(), "en"); // "Dec 28, 2026, 9:05 AM"
 */
export function timeText(milliseconds: number, locale: HealthLocale, timeZone?: string): string {
  return new Intl.DateTimeFormat(REGION[locale], {
    dateStyle: "medium",
    timeStyle: "short",
    ...(timeZone ? { timeZone } : {}),
  }).format(milliseconds);
}

/**
 * A place's name from its identifier (`old-metamask` → "Old MetaMask").
 *
 * @example
 * placeName("kraken"); // "Kraken"
 */
export function placeName(identifier: string): string {
  return (
    PLACE_NAMES[identifier] ??
    identifier
      .split("-")
      .map((word) => word[0]!.toUpperCase() + word.slice(1))
      .join(" ")
  );
}
