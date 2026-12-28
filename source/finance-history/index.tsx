"use client";
import { useState } from "react";
import { Button } from "@sharadox/interface-web-library/button";
import { DataTable } from "@sharadox/interface-web-library/data-table";
import type { DataTableColumn, DataTableSort } from "@sharadox/interface-web-library/data-table/type";
import { EmptyState } from "@sharadox/interface-web-library/empty-state";
import { Select } from "@sharadox/interface-web-library/select";
import { centsOf } from "@sharadox/micael-pires-web-library/finance-decimal";
import { euroText, placeName, quantityText } from "@sharadox/micael-pires-web-library/finance-text";
import {
  filterTransactions,
  sortTransactions,
  transactionChoices,
} from "@sharadox/micael-pires-web-library/finance-transaction-filter";
import { FINANCE_WORDS, TRANSACTION_KIND_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceHistoryProperties } from "@sharadox/micael-pires-web-library/finance-history/type";
import type {
  FinanceTransactionFilter,
  FinanceTransactionSort,
} from "@sharadox/micael-pires-web-library/finance-transaction-filter/type";
import type { FinanceTransaction } from "@sharadox/micael-pires-web-library/finance-summary/type";
import styles from "./index.module.scss";

const words = FINANCE_WORDS.history;
const PAGE_SIZE = 20;
const NONE = "–";
const ALL = "";

/**
 * The History: every transaction in a table, newest first, twenty to a page, filtered by year, kind, place and asset
 * (the choices come from the transactions there are) and sorted by any column across every page.
 *
 * @example
 * <FinanceHistory locale="en" transactions={summary.transactions} />
 */
export function FinanceHistory({ locale, transactions }: FinanceHistoryProperties) {
  const [filter, setFilter] = useState<FinanceTransactionFilter>({});
  const [sort, setSort] = useState<FinanceTransactionSort>({ key: "date", direction: "descending" });
  const [page, setPage] = useState(0);
  const choices = transactionChoices(transactions ?? []);
  const shown = transactions ? sortTransactions(filterTransactions(transactions, filter), sort) : undefined;
  const pages = Math.max(1, Math.ceil((shown?.length ?? 0) / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const change = (next: FinanceTransactionFilter) => {
    setFilter(next);
    setPage(0);
  };
  const select = (
    key: keyof FinanceTransactionFilter,
    label: string,
    options: readonly { value: string; label: string }[],
    read: (value: string) => FinanceTransactionFilter[typeof key],
  ) => (
    <Select
      label={label}
      options={[{ value: ALL, label: words.all[locale] }, ...options]}
      value={filter[key] === undefined ? ALL : String(filter[key])}
      onChange={(value) => change({ ...filter, [key]: value === ALL ? undefined : read(value) })}
      disabled={!transactions}
    />
  );
  const columns: DataTableColumn<FinanceTransaction>[] = [
    {
      key: "date",
      label: words.date[locale],
      sortable: true,
      cell: (item) => dateText(item.date, locale, { day: "numeric", month: "short", year: "numeric" }),
    },
    {
      key: "kind",
      label: words.kind[locale],
      sortable: true,
      cell: (item) => TRANSACTION_KIND_WORDS[item.kind][locale],
    },
    { key: "place", label: words.place[locale], sortable: true, cell: (item) => placeName(item.place) },
    { key: "asset", label: words.asset[locale], sortable: true, cell: (item) => <strong>{item.asset}</strong> },
    {
      key: "quantity",
      label: words.quantity[locale],
      align: "end",
      cell: (item) => quantityText(item.quantity, locale),
    },
    {
      key: "value",
      label: words.value[locale],
      align: "end",
      sortable: true,
      cell: (item) => (item.valueEur === undefined ? NONE : euroText(centsOf(item.valueEur), locale)),
    },
    {
      key: "fee",
      label: words.fee[locale],
      align: "end",
      cell: (item) => (item.feeEur === undefined ? NONE : euroText(centsOf(item.feeEur), locale)),
    },
    {
      key: "detail",
      label: words.detail[locale],
      wrap: true,
      cell: ({ counterpart }) =>
        counterpart?.place
          ? fillWords(words.toPlace[locale], { place: placeName(counterpart.place) })
          : counterpart?.asset && counterpart.quantity
            ? fillWords(words.forAsset[locale], {
                quantity: quantityText(counterpart.quantity, locale),
                asset: counterpart.asset,
              })
            : (counterpart?.asset ?? NONE),
    },
  ];
  const filtered = Object.values(filter).some((value) => value !== undefined);
  return (
    <div className={styles.history}>
      <div className={styles.filters}>
        {select(
          "year",
          words.year[locale],
          choices.years.map((year) => ({ value: String(year), label: String(year) })),
          Number,
        )}
        {select(
          "kind",
          words.kind[locale],
          choices.kinds.map((kind) => ({ value: kind, label: TRANSACTION_KIND_WORDS[kind][locale] })),
          (value) => value as FinanceTransaction["kind"],
        )}
        {select(
          "place",
          words.place[locale],
          choices.places.map((place) => ({ value: place, label: placeName(place) })),
          String,
        )}
        {select(
          "asset",
          words.asset[locale],
          choices.assets.map((asset) => ({ value: asset, label: asset })),
          String,
        )}
        {filtered && (
          <Button look="secondary" icon="close" onClick={() => change({})}>
            {words.clear[locale]}
          </Button>
        )}
      </div>
      {shown && <p className={styles.count}>{fillWords(words.count[locale], { count: shown.length })}</p>}
      <DataTable
        caption={words.caption[locale]}
        columns={columns}
        rows={shown?.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE)}
        identify={(item) => item.id}
        sort={sort}
        onSortChange={(next: DataTableSort) => {
          setSort(next as FinanceTransactionSort);
          setPage(0);
        }}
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
      {pages > 1 && (
        <nav className={styles.paging} aria-label={words.paging[locale]}>
          <Button look="secondary" icon="chevron-left" disabled={current === 0} onClick={() => setPage(current - 1)}>
            {words.previous[locale]}
          </Button>
          <span>{fillWords(words.page[locale], { page: current + 1, pages })}</span>
          <Button
            look="secondary"
            icon="chevron-right"
            disabled={current === pages - 1}
            onClick={() => setPage(current + 1)}
          >
            {words.next[locale]}
          </Button>
        </nav>
      )}
    </div>
  );
}
