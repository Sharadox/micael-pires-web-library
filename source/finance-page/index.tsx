"use client";
import { useEffect, useState } from "react";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { FinanceHistory } from "@sharadox/micael-pires-web-library/finance-history";
import { FinanceHoldingTable } from "@sharadox/micael-pires-web-library/finance-holding-table";
import { FinanceOverview } from "@sharadox/micael-pires-web-library/finance-overview";
import { browserFinancePrices } from "@sharadox/micael-pires-web-library/finance-price";
import { useFinancePrices } from "@sharadox/micael-pires-web-library/finance-price-watch";
import { FinanceQuestionList } from "@sharadox/micael-pires-web-library/finance-question-list";
import { FinanceStateCard } from "@sharadox/micael-pires-web-library/finance-state-card";
import { FinanceTaxList } from "@sharadox/micael-pires-web-library/finance-tax-list";
import { valueHoldings } from "@sharadox/micael-pires-web-library/finance-valuation";
import { FINANCE_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import type { FinancePageProperties } from "@sharadox/micael-pires-web-library/finance-page/type";
import type { FinanceLoad } from "@sharadox/micael-pires-web-library/finance-source/type";

/** What the page has: still loading, the source's answer, or an error reading it. */
type Loaded = { state: "loading" } | FinanceLoad | { state: "error" };

/**
 * The Finance area of application.micaelpires.com, one page with its side menu: Overview, Holdings, History, Taxes
 * and Open Questions, each with the sentence saying what it is. Every card shows at once; the figures stream in from
 * `source` (decrypted on the device), and crypto prices from the browser (`prices`). The owner's figures carry the
 * End-to-End Encrypted badge, the made-up ones a Sample Data badge; locked, empty and unreadable each say so plainly.
 *
 * @example
 * <FinancePage locale="en" source={folderFinanceSource({ address, identity })} unlock={<UnlockButton />} />
 */
export function FinancePage({ locale, source, unlock, prices = browserFinancePrices }: FinancePageProperties) {
  const [answer, setAnswer] = useState<{ source: FinancePageProperties["source"]; loaded: Loaded }>();
  useEffect(() => {
    let open = true;
    source.load().then(
      (loaded) => open && setAnswer({ source, loaded }),
      () => open && setAnswer({ source, loaded: { state: "error" } }),
    );
    return () => {
      open = false;
    };
  }, [source]);
  const loaded: Loaded = answer?.source === source ? answer.loaded : { state: "loading" };
  const summary = loaded.state === "ready" ? loaded.summary : undefined;
  const ids = summary
    ? [
        ...new Set(
          summary.holdings.flatMap((holding) => ("coingeckoId" in holding.price ? [holding.price.coingeckoId] : [])),
        ),
      ].sort()
    : undefined;
  const priceState = useFinancePrices(prices, ids && ids.length > 0 ? ids : undefined);
  const values = summary && valueHoldings(summary.holdings, priceState.prices);

  if (loaded.state === "locked" || loaded.state === "empty" || loaded.state === "error")
    return (
      <AreaShell locale={locale} area="finance" sections={[]}>
        <FinanceStateCard locale={locale} state={loaded.state} unlock={unlock} />
      </AreaShell>
    );

  const badge = source.sample ? (
    <StatusBadge tone="info">{FINANCE_WORDS.sample.badge[locale]}</StatusBadge>
  ) : (
    <EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />
  );
  return (
    <AreaShell locale={locale} area="finance">
      <Section
        id="overview"
        title={FINANCE_WORDS.overview.title[locale]}
        description={FINANCE_WORDS.overview.description[locale]}
        action={badge}
      >
        <FinanceOverview
          locale={locale}
          prices={priceState}
          {...(summary ? { summary } : {})}
          {...(values ? { values } : {})}
          {...(source.sample ? { sample: true } : {})}
        />
      </Section>
      <Section
        id="holdings"
        title={FINANCE_WORDS.holdings.title[locale]}
        description={FINANCE_WORDS.holdings.description[locale]}
        action={badge}
      >
        <FinanceHoldingTable
          locale={locale}
          {...(values ? { values } : {})}
          {...(summary ? { platforms: summary.platforms } : {})}
        />
      </Section>
      <Section
        id="history"
        title={FINANCE_WORDS.history.title[locale]}
        description={FINANCE_WORDS.history.description[locale]}
        action={badge}
      >
        <FinanceHistory locale={locale} {...(summary ? { transactions: summary.transactions } : {})} />
      </Section>
      <Section
        id="taxes"
        title={FINANCE_WORDS.taxes.title[locale]}
        description={FINANCE_WORDS.taxes.description[locale]}
        action={badge}
      >
        <FinanceTaxList locale={locale} {...(summary ? { summary } : {})} />
      </Section>
      <Section
        id="open-questions"
        title={FINANCE_WORDS.questions.title[locale]}
        description={FINANCE_WORDS.questions.description[locale]}
        action={badge}
      >
        <FinanceQuestionList locale={locale} {...(summary ? { summary } : {})} />
      </Section>
    </AreaShell>
  );
}
