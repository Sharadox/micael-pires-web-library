import { Card } from "@sharadox/interface-web-library/card";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import type { StatusTone } from "@sharadox/interface-web-library/status-badge/type";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { centsOf } from "@sharadox/micael-pires-web-library/finance-decimal";
import { FinanceDeclarationTable } from "@sharadox/micael-pires-web-library/finance-declaration-table";
import { euroText } from "@sharadox/micael-pires-web-library/finance-text";
import { taxYearViews } from "@sharadox/micael-pires-web-library/finance-tax-year";
import { FINANCE_WORDS, TAX_STATUS_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceTaxYearStatus } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { FinanceTaxYearView } from "@sharadox/micael-pires-web-library/finance-tax-year/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { FinanceTaxListProperties } from "@sharadox/micael-pires-web-library/finance-tax-list/type";
import styles from "./index.module.scss";

const words = FINANCE_WORDS.taxes;
/** Calm tones: a year waiting on answers is a thing to look into, never an alarm. */
const TONE: Readonly<Record<FinanceTaxYearStatus, StatusTone>> = {
  ready: "info",
  blocked: "warning",
  "nothing-to-declare": "neutral",
};

/** The sentence under a year's title: nothing to declare, not over yet, past its filing time, or its filing time. */
const yearSentence = (year: FinanceTaxYearView, locale: HealthLocale) => {
  const day = (text: string) => dateText(text, locale, { day: "numeric", month: "short", year: "numeric" });
  const window = { from: day(year.filingFrom), until: day(year.filingUntil) };
  if (year.status === "nothing-to-declare") return words.yearNothing[locale];
  if (year.inProgress) return fillWords(words.yearInProgress[locale], window);
  if (year.late) return fillWords(words.yearLate[locale], window);
  return fillWords(words.yearDescription[locale], window);
};

/**
 * The Taxes section, a declaration helper for the IRS (Modelo 3): Portugal's rules in short (crypto under 365 days at
 * 28% or by aggregation, in Annex J for a foreign platform; 365 days or more exempt but declared in Annex G1; income
 * from abroad in Annex J, with the tax withheld there), a plain note that an accountant confirms every line, and,
 * when a past year is still to declare, a calm note that it can still be declared late. Then each tax year, newest
 * first: its status (Ready to Declare, Waiting on Questions, Nothing to Declare), when it is declared, its figures with
 * an estimate at 28%, and its declaration lines (`FinanceDeclarationTable`). Not tax advice.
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
          {years?.some((year) => year.late) && <li>{words.noteLate[locale]}</li>}
        </ul>
      </Card>
      {!years || !summary ? (
        <Skeleton label={FINANCE_WORDS.state.loading[locale]} shape="cards" rows={2} />
      ) : years.length === 0 ? (
        <p className={styles.note}>{words.none[locale]}</p>
      ) : (
        years.map((year) => (
          <Card
            key={year.year}
            title={String(year.year)}
            description={yearSentence(year, locale)}
            action={<StatusBadge tone={TONE[year.status]}>{TAX_STATUS_WORDS[year.status][locale]}</StatusBadge>}
            actionPlace="head"
          >
            <dl className={styles.terms}>
              <div>
                <dt>{words.exemptGain[locale]}</dt>
                <dd>{euros(centsOf(year.crypto.exemptGainEur))}</dd>
              </div>
              <div>
                <dt>{words.taxableGain[locale]}</dt>
                <dd>{euros(centsOf(year.crypto.taxableGainEur))}</dd>
              </div>
              <div>
                <dt>{words.cryptoLoss[locale]}</dt>
                <dd>{euros(centsOf(year.crypto.lossEur))}</dd>
              </div>
              <div>
                <dt>{words.cryptoSales[locale]}</dt>
                <dd>{year.crypto.sales}</dd>
              </div>
              <div>
                <dt>{words.shareGain[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.gainEur))}</dd>
              </div>
              <div>
                <dt>{words.shareLoss[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.lossEur))}</dd>
              </div>
              <div>
                <dt>{words.dividends[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.dividendsEur))}</dd>
              </div>
              <div>
                <dt>{words.withheld[locale]}</dt>
                <dd>{euros(centsOf(year.stocks.withheldTaxEur))}</dd>
              </div>
              <div>
                <dt>{words.shareSales[locale]}</dt>
                <dd>{year.stocks.sales}</dd>
              </div>
              <div>
                <dt>{words.estimate[locale]}</dt>
                <dd>{euros(year.estimateCents)}</dd>
              </div>
            </dl>
            {year.declaration.length > 0 && (
              <FinanceDeclarationTable locale={locale} year={year} openQuestions={summary.openQuestions} />
            )}
          </Card>
        ))
      )}
    </div>
  );
}
