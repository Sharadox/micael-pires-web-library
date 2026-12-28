import { Card } from "@sharadox/interface-web-library/card";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { SkeletonValue } from "@sharadox/interface-web-library/skeleton-value";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { BarChart } from "@sharadox/micael-pires-web-library/bar-chart";
import { euroText, placeName, timeText } from "@sharadox/micael-pires-web-library/finance-text";
import { financeTotals, splitByKind, splitByPlace } from "@sharadox/micael-pires-web-library/finance-valuation";
import { ASSET_KIND_WORDS, FINANCE_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceOverviewProperties } from "@sharadox/micael-pires-web-library/finance-overview/type";
import type { FinanceSlice } from "@sharadox/micael-pires-web-library/finance-valuation/type";
import styles from "./index.module.scss";

const words = FINANCE_WORDS.overview;
const price = FINANCE_WORDS.price;

/**
 * The Finance area's Overview: what was invested (net), the value now, the all-time result (value now + withdrawn −
 * deposited) and its realized part, the value split by kind and by place (charts in the text's color, with their
 * numbers in a table), and where the prices come from (their state, their time, and how the request protects what
 * the owner holds).
 *
 * @example
 * <FinanceOverview locale="en" summary={summary} values={values} prices={prices} />
 */
export function FinanceOverview({ locale, summary, values, prices, sample }: FinanceOverviewProperties) {
  const totals = summary && values ? financeTotals(summary, values) : undefined;
  const figure = (cents: number | undefined, sign = false) => (
    <p className={styles.number}>
      {cents === undefined ? <SkeletonValue width="9ch" /> : euroText(cents, locale, { sign })}
    </p>
  );
  const chart = (title: string, column: string, slices: FinanceSlice[] | undefined, name: (key: string) => string) =>
    slices ? (
      <BarChart
        label={title}
        orientation="horizontal"
        columns={[column, words.value[locale]]}
        empty={words.empty[locale]}
        bars={slices.map((slice) => ({
          key: slice.key,
          label: name(slice.key),
          value: slice.valueCents,
          valueText: euroText(slice.valueCents, locale, { compact: true }),
          tableText: euroText(slice.valueCents, locale),
        }))}
      />
    ) : (
      <Skeleton label={FINANCE_WORDS.state.loading[locale]} shape="lines" />
    );
  const kindName = (key: string) => ASSET_KIND_WORDS[key as keyof typeof ASSET_KIND_WORDS][locale];
  const status =
    prices.status === "loading" ? (
      <StatusBadge tone="neutral">{price.loading[locale]}</StatusBadge>
    ) : prices.status === "ready" ? (
      <StatusBadge tone="success">{price.ready[locale]}</StatusBadge>
    ) : (
      <StatusBadge tone="warning">{price.unavailable[locale]}</StatusBadge>
    );
  const at = prices.at === null ? undefined : timeText(prices.at, locale);
  return (
    <div className={styles.stack}>
      {sample && (
        <Card title={FINANCE_WORDS.sample.title[locale]} description={FINANCE_WORDS.sample.description[locale]} />
      )}
      <div className={styles.grid}>
        <Card title={words.invested[locale]} description={words.investedDescription[locale]}>
          {figure(totals?.netInvestedCents)}
        </Card>
        <Card title={words.valueNow[locale]} description={words.valueNowDescription[locale]}>
          {figure(totals?.valueCents)}
        </Card>
        <Card title={words.allTimeResult[locale]} description={words.allTimeResultDescription[locale]}>
          {figure(totals?.allTimeResultCents, true)}
        </Card>
        <Card title={words.realized[locale]} description={words.realizedDescription[locale]}>
          {figure(totals?.realizedCents, true)}
        </Card>
      </div>
      {totals && totals.unpriced > 0 && (
        <p className={styles.note}>{fillWords(words.unpriced[locale], { count: totals.unpriced })}</p>
      )}
      <div className={styles.pair}>
        <Card title={words.byKind[locale]} description={words.byKindDescription[locale]}>
          {chart(words.byKind[locale], words.kind[locale], values && splitByKind(values), kindName)}
        </Card>
        <Card title={words.byPlace[locale]} description={words.byPlaceDescription[locale]}>
          {chart(words.byPlace[locale], words.place[locale], values && splitByPlace(values), placeName)}
        </Card>
      </div>
      <Card title={price.title[locale]} description={price.description[locale]} action={status} actionPlace="head">
        <div className={styles.stack}>
          {prices.status !== "loading" && (
            <p className={styles.note}>
              {prices.status === "ready"
                ? fillWords(price.readyAt[locale], { time: at! })
                : at === undefined
                  ? price.unavailableNone[locale]
                  : fillWords(price.unavailableAt[locale], { time: at })}
            </p>
          )}
          <p className={styles.note}>{price.privacy[locale]}</p>
        </div>
      </Card>
    </div>
  );
}
