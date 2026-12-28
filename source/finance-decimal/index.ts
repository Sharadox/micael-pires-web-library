import { readDecimal } from "@sharadox/money-web-library/decimal-read";
import { divideInteger } from "@sharadox/money-web-library/integer-divide";

/** A decimal as whole units over a power of ten. */
type Exact = { units: bigint; scale: bigint };

const exact = (text: string): Exact => readDecimal(text);

/** The two decimals over the same (the larger) scale. */
const aligned = (first: Exact, second: Exact): [bigint, bigint, bigint] => {
  const scale = first.scale > second.scale ? first.scale : second.scale;
  return [first.units * (scale / first.scale), second.units * (scale / second.scale), scale];
};

/** A decimal written plainly, without trailing zeros (`"-1.25"`, `"0"`). */
const write = ({ units, scale }: Exact): string => {
  const digits = String(scale).length - 1;
  const sign = units < 0n ? "-" : "";
  const text = String(units < 0n ? -units : units).padStart(digits + 1, "0");
  const whole = text.slice(0, text.length - digits);
  const fraction = text.slice(text.length - digits).replace(/0+$/, "");
  return `${sign}${whole}${fraction ? `.${fraction}` : ""}`;
};

/**
 * The exact sum of decimal texts (quantities of a coin, euros), never through floats.
 *
 * @example
 * addDecimals("0.1", "0.2"); // "0.3"
 */
export function addDecimals(...texts: readonly string[]): string {
  const total = texts.map(exact).reduce(
    (sum, next) => {
      const [first, second, scale] = aligned(sum, next);
      return { units: first + second, scale };
    },
    { units: 0n, scale: 1n },
  );
  return write(total);
}

/**
 * The exact difference of two decimal texts.
 *
 * @example
 * subtractDecimals("1", "0.00000001"); // "0.99999999"
 */
export function subtractDecimals(from: string, amount: string): string {
  return addDecimals(from, write({ ...exact(amount), units: -exact(amount).units }));
}

/**
 * How two decimal texts compare: -1, 0 or 1.
 *
 * @example
 * compareDecimals("0.10", "0.1"); // 0
 */
export function compareDecimals(first: string, second: string): -1 | 0 | 1 {
  const [one, other] = aligned(exact(first), exact(second));
  return one < other ? -1 : one > other ? 1 : 0;
}

/**
 * Euros written as a decimal text, in whole cents, rounded half up once.
 *
 * @example
 * centsOf("12.345"); // 1235
 */
export function centsOf(text: string): number {
  const { units, scale } = exact(text);
  return Number(divideInteger(units * 100n, scale));
}

/**
 * A quantity times a price in euros, in whole cents, rounded half up once, exact for tiny prices and long quantities.
 *
 * @example
 * productCents("0.5", "85432.10"); // 4271605
 */
export function productCents(quantity: string, price: string): number {
  const one = exact(quantity);
  const other = exact(price);
  return Number(divideInteger(one.units * other.units * 100n, one.scale * other.scale));
}
