"use client";
import { DataTable } from "@sharadox/interface-web-library/data-table";
import type { DataTableColumn } from "@sharadox/interface-web-library/data-table/type";
import { EmptyState } from "@sharadox/interface-web-library/empty-state";
import { compareDecimals } from "@sharadox/micael-pires-web-library/finance-decimal";
import {
  euroText,
  placeName,
  priceText,
  quantityText,
  shareText,
} from "@sharadox/micael-pires-web-library/finance-text";
import { FINANCE_WORDS, PLACE_KIND_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceHoldingTableProperties } from "@sharadox/micael-pires-web-library/finance-holding-table/type";
import type { FinanceHoldingValue } from "@sharadox/micael-pires-web-library/finance-valuation/type";
import styles from "./index.module.scss";

const words = FINANCE_WORDS.holdings;
const NONE = "–";

/** Nulls (no price) always sort last. */
const byNumber =
  (pick: (value: FinanceHoldingValue) => number | null) => (first: FinanceHoldingValue, second: FinanceHoldingValue) =>
    (pick(first) ?? Number.NEGATIVE_INFINITY) - (pick(second) ?? Number.NEGATIVE_INFINITY);
const byText =
  (pick: (value: FinanceHoldingValue) => string) => (first: FinanceHoldingValue, second: FinanceHoldingValue) =>
    pick(first).localeCompare(pick(second));

/**
 * The Holdings table: one row per holding (an asset at a place), with its place and the kind of place, its network
 * (never an address), quantity, cost, value now (and, for a stock or an ETF, the day of its last known price), result
 * and share of the whole; every column sorts. A list of cards on a phone.
 *
 * @example
 * <FinanceHoldingTable locale="en" values={values} platforms={summary.platforms} />
 */
export function FinanceHoldingTable({ locale, values, platforms = [] }: FinanceHoldingTableProperties) {
  const kinds = new Map(platforms.map((platform) => [platform.place.identifier, platform.place.kind]));
  const columns: DataTableColumn<FinanceHoldingValue>[] = [
    {
      key: "asset",
      label: words.asset[locale],
      sortable: true,
      compare: byText((value) => value.holding.asset),
      cell: (value) => <strong>{value.holding.asset}</strong>,
    },
    {
      key: "place",
      label: words.place[locale],
      sortable: true,
      compare: byText((value) => value.holding.place),
      cell: (value) => {
        const kind = kinds.get(value.holding.place);
        return (
          <span className={styles.cell}>
            <span>{placeName(value.holding.place)}</span>
            {kind && <span className={styles.soft}>{PLACE_KIND_WORDS[kind][locale]}</span>}
          </span>
        );
      },
    },
    {
      key: "network",
      label: words.network[locale],
      sortable: true,
      compare: byText((value) => value.holding.network ?? ""),
      cell: (value) => (value.holding.network ? placeName(value.holding.network) : NONE),
    },
    {
      key: "quantity",
      label: words.quantity[locale],
      align: "end",
      sortable: true,
      compare: (first, second) => compareDecimals(first.holding.quantity, second.holding.quantity),
      cell: (value) => quantityText(value.holding.quantity, locale),
    },
    {
      key: "cost",
      label: words.cost[locale],
      align: "end",
      sortable: true,
      compare: byNumber((value) => value.costCents),
      cell: (value) => euroText(value.costCents, locale),
    },
    {
      key: "value",
      label: words.value[locale],
      align: "end",
      sortable: true,
      compare: byNumber((value) => value.valueCents),
      cell: (value) => (
        <span className={styles.cell}>
          <span>{value.valueCents === null ? NONE : euroText(value.valueCents, locale)}</span>
          {value.priceEur !== undefined && (
            <span className={styles.soft}>
              {value.priceAt
                ? fillWords(FINANCE_WORDS.price.lastKnown[locale], {
                    date: dateText(value.priceAt, locale, { day: "numeric", month: "short", year: "numeric" }),
                  })
                : priceText(value.priceEur, locale)}
            </span>
          )}
        </span>
      ),
    },
    {
      key: "result",
      label: words.result[locale],
      align: "end",
      sortable: true,
      compare: byNumber((value) => value.resultCents),
      cell: (value) => (value.resultCents === null ? NONE : euroText(value.resultCents, locale, { sign: true })),
    },
    {
      key: "share",
      label: words.share[locale],
      align: "end",
      sortable: true,
      compare: byNumber((value) => value.shareBasisPoints),
      cell: (value) => (value.shareBasisPoints === null ? NONE : shareText(value.shareBasisPoints, locale)),
    },
  ];
  return (
    <DataTable
      caption={words.title[locale]}
      columns={columns}
      rows={values}
      identify={(value) => `${value.holding.asset} ${value.holding.place} ${value.holding.network ?? ""}`}
      words={{
        actions: FINANCE_WORDS.table.actions[locale],
        loading: words.loading[locale],
        sortBy: FINANCE_WORDS.table.sortBy[locale],
        ascending: FINANCE_WORDS.table.ascending[locale],
        descending: FINANCE_WORDS.table.descending[locale],
      }}
      density="compact"
      empty={<EmptyState title={words.emptyTitle[locale]} description={words.emptyDescription[locale]} compact />}
    />
  );
}
