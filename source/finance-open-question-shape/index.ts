import type {
  FinanceOpenQuestionChannel,
  FinanceOpenQuestionKind,
} from "@sharadox/micael-pires-web-library/finance-summary/type";

/** What a kind of open question carries: its place, its asset, and the channels it may name (none: no channel). */
export type FinanceOpenQuestionShape = {
  place: boolean;
  asset: boolean;
  channels: readonly FinanceOpenQuestionChannel[];
};

/**
 * Each kind of open question's shape: crypto from or to a place not in the record names where it arrived or left and
 * its asset (and maybe its payment service: received or sent through it, or paid to a merchant with it, for crypto
 * that left); an asset without a price source names the asset; open positions without a value name the broker.
 * `checkFinanceSummary` holds every question to it, and `openQuestionText` words it.
 *
 * @example
 * OPEN_QUESTION_SHAPES["unknown-destination"].channels; // ["pay", "merchant-pay"]
 */
export const OPEN_QUESTION_SHAPES: Readonly<Record<FinanceOpenQuestionKind, FinanceOpenQuestionShape>> = {
  "unknown-origin": { place: true, asset: true, channels: ["pay"] },
  "unknown-destination": { place: true, asset: true, channels: ["pay", "merchant-pay"] },
  "price-unknown": { place: false, asset: true, channels: [] },
  "open-position-value": { place: true, asset: false, channels: [] },
};
