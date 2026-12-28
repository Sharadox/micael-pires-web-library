import { Card } from "@sharadox/interface-web-library/card";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import type { StatusTone } from "@sharadox/interface-web-library/status-badge/type";
import { centsOf } from "@sharadox/micael-pires-web-library/finance-decimal";
import { euroText } from "@sharadox/micael-pires-web-library/finance-text";
import { taxYearViews } from "@sharadox/micael-pires-web-library/finance-tax-year";
import { FINANCE_WORDS, TAX_STATUS_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceTaxStatus } from "@sharadox/micael-pires-web-library/finance-tax-year/type";
import type { FinanceTaxListProperties } from "@sharadox/micael-pires-web-library/finance-tax-list/type";
import styles from "./index.module.scss";

const words = FINANCE_WORDS.taxes;
/** Calm tones: a year not declared yet is a thing to do, never an alarm. */
const TONE: Readonly<Record<FinanceTaxStatus, StatusTone>> = {
  declared: "success",
  "in-progress": "neutral",
  "not-declared": "info",
};

/**
 * The Taxes section: Portugal's rules in short (category G: crypto under 365 days taxable at 28% or by aggregation,
 * 365 days or more exempt but declared in Annex G1, shares and dividends) with a plain note to talk to an accountant,
 * then each tax year, newest first, with its state, its figures, an estimate at 28%, and what isn't declared yet
 * (each with a calm "Not Declared Yet" badge). Not tax advice.
 *
 * @example
 * <FinanceTaxList locale="en" summary={summary} />
 */
export function FinanceTaxList({ locale, summary }: FinanceTaxListProperties) {
  const euros = (cents: number) => euroText(cents, locale);
  const years = summary && taxYearViews(summary);
  return (
    <div className={styles.stack}>
      <Card title={words.noteTitle[locale]} description={words.noteDescription[locale]}>
        <ul className={styles.rules}>
          <li>{words.noteShort[locale]}</li>
          <li>{words.noteLong[locale]}</li>
          <li>{words.noteShares[locale]}</li>
          <li>{words.noteAdvice[locale]}</li>
        </ul>
      </Card>
      {!years ? (
        <Skeleton label={FINANCE_WORDS.state.loading[locale]} shape="cards" rows={2} />
      ) : years.length === 0 ? (
        <p className={styles.note}>{words.none[locale]}</p>
      ) : (
        <div className={styles.grid}>
          {years.map((year) => (
            <Card
              key={year.year}
              title={String(year.year)}
              description={fillWords(words.yearDescription[locale], { year: year.year })}
              action={<StatusBadge tone={TONE[year.status]}>{TAX_STATUS_WORDS[year.status][locale]}</StatusBadge>}
              actionPlace="head"
            >
              <dl className={styles.terms}>
                <dt>{words.exemptGain[locale]}</dt>
                <dd>{euros(centsOf(year.crypto.exemptGainEur))}</dd>
                <dt>{words.taxableGain[locale]}</dt>
                <dd>{euros(centsOf(year.crypto.taxableGainEur))}</dd>
                <dt>{words.cryptoLoss[locale]}</dt>
                <dd>{euros(centsOf(year.crypto.lossEur))}</dd>
                <dt>{words.cryptoSales[locale]}</dt>
                <dd>{year.crypto.sales}</dd>
                <dt>{words.shareGain[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.gainEur))}</dd>
                <dt>{words.shareLoss[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.lossEur))}</dd>
                <dt>{words.dividends[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.dividendsEur))}</dd>
                <dt>{words.withheld[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.withheldTaxEur))}</dd>
                <dt>{words.shareSales[locale]}</dt>
                <dd>{year.stocks.sales}</dd>
                <dt>{words.estimate[locale]}</dt>
                <dd>{euros(year.estimateCents)}</dd>
              </dl>
              {year.undeclared.length > 0 && (
                <div className={styles.undeclared}>
                  <ul className={styles.items} aria-label={words.undeclaredTitle[locale]}>
                    {year.undeclared.map((item, index) => (
                      <li key={index}>
                        <StatusBadge tone="info">{words.undeclaredTitle[locale]}</StatusBadge>
                        <span>{item.description}</span>
                        <strong>{euros(centsOf(item.amountEur))}</strong>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.note}>{words.undeclaredNote[locale]}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
