import { ButtonGroup } from "@sharadox/interface-web-library/button-group";
import { CopyButton } from "@sharadox/interface-web-library/copy-button";
import { DataTable } from "@sharadox/interface-web-library/data-table";
import type { DataTableColumn } from "@sharadox/interface-web-library/data-table/type";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { centsOf } from "@sharadox/micael-pires-web-library/finance-decimal";
import { declarationLineText } from "@sharadox/micael-pires-web-library/finance-declaration-text";
import { openQuestionText } from "@sharadox/micael-pires-web-library/finance-open-question-text";
import { openQuestionAnchor } from "@sharadox/micael-pires-web-library/finance-question-anchor";
import { sourceDocumentText } from "@sharadox/micael-pires-web-library/finance-source-document-text";
import { euroText } from "@sharadox/micael-pires-web-library/finance-text";
import {
  COUNTRY_WORDS,
  DECLARATION_FIGURE_WORDS,
  DECLARATION_KIND_WORDS,
  FINANCE_WORDS,
} from "@sharadox/micael-pires-web-library/finance-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceDeclarationLine } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { FinanceDeclarationTableProperties } from "@sharadox/micael-pires-web-library/finance-declaration-table/type";
import styles from "./index.module.scss";

const words = FINANCE_WORDS.taxes;

/** Whole cents as the Portal das Finanças takes them: a comma before the cents, no grouping, no symbol ("-48,60"). */
const portalAmount = (cents: number) => {
  const whole = Math.abs(cents);
  return `${cents < 0 ? "-" : ""}${Math.floor(whole / 100)},${String(whole % 100).padStart(2, "0")}`;
};

const countryText = (code: string, locale: HealthLocale) => {
  const name = COUNTRY_WORDS[code];
  return name ? fillWords(words.countryCode[locale], { code, name: name[locale] }) : code;
};

/**
 * One year's declaration lines as a table (cards on a phone): where each goes on the Modelo 3 (annex, table, code,
 * countries; "to confirm" where the record can't say), what it is, with its "Accountant to Confirm" badge, the
 * figures to type in, each with a copy button giving it as the Portal das Finanças takes it ("185,20"), the documents
 * behind them, and the open questions it waits on, each a link to its card. Every sentence and name is written in the
 * page's language from the line's data (`declarationLineText`, `sourceDocumentText`, `openQuestionText`).
 *
 * @example
 * <FinanceDeclarationTable locale="en" year={year} openQuestions={summary.openQuestions} />
 */
export function FinanceDeclarationTable({ locale, year, openQuestions }: FinanceDeclarationTableProperties) {
  const titles = new Map(
    openQuestions.map((question) => [question.identifier, openQuestionText(question, locale).title]),
  );
  const columns: DataTableColumn<FinanceDeclarationLine>[] = [
    {
      key: "where",
      label: words.where[locale],
      cell: (line) => (
        <span className={styles.stack}>
          <strong>
            {line.annex ? fillWords(words.annex[locale], { annex: line.annex }) : words.annexToConfirm[locale]}
          </strong>
          {line.annex && (
            <span>
              {line.table ? fillWords(words.table[locale], { table: line.table }) : words.tableToConfirm[locale]}
            </span>
          )}
          {line.field && <span>{fillWords(words.field[locale], { field: line.field })}</span>}
          {line.sourceCountry && (
            <span className={styles.soft}>
              {fillWords(words.sourceCountry[locale], { country: countryText(line.sourceCountry, locale) })}
            </span>
          )}
          {line.counterpartCountry && (
            <span className={styles.soft}>
              {fillWords(words.counterpartCountry[locale], { country: countryText(line.counterpartCountry, locale) })}
            </span>
          )}
        </span>
      ),
    },
    {
      key: "what",
      label: words.what[locale],
      wrap: true,
      cell: (line) => (
        <span className={styles.stack}>
          <strong>{DECLARATION_KIND_WORDS[line.kind][locale]}</strong>
          <span>{declarationLineText(line, locale)}</span>
          {line.entries && line.entries > 1 && (
            <span className={styles.soft}>{fillWords(words.entries[locale], { count: line.entries })}</span>
          )}
          <StatusBadge tone="neutral">{words.confirm[locale]}</StatusBadge>
        </span>
      ),
    },
    {
      key: "figures",
      label: words.figures[locale],
      cell: (line) =>
        line.figures.length === 0 ? (
          <span className={styles.soft}>{words.noFigures[locale]}</span>
        ) : (
          <span className={styles.stack}>
            {line.figures.map((figure) => {
              const cents = centsOf(figure.amountEur);
              const name = DECLARATION_FIGURE_WORDS[figure.kind][locale];
              return (
                <span key={figure.kind} className={styles.figure}>
                  <span className={styles.soft}>{name}</span>
                  <strong>{euroText(cents, locale)}</strong>
                  {/* Too narrow for its words (a phone), the button shows its icon alone, its words as its name. */}
                  <ButtonGroup className={styles.copy}>
                    <CopyButton
                      value={portalAmount(cents)}
                      label={fillWords(words.copyFigure[locale], { figure: name })}
                      copiedLabel={words.copied[locale]}
                    />
                  </ButtonGroup>
                </span>
              );
            })}
          </span>
        ),
    },
    {
      key: "sources",
      label: words.sources[locale],
      wrap: true,
      cell: (line) => (
        <span className={styles.stack}>
          {line.sourceDocuments.map((document) => {
            const name = sourceDocumentText(document, locale);
            return <span key={name}>{name}</span>;
          })}
        </span>
      ),
    },
    {
      key: "waiting",
      label: words.waitingOn[locale],
      wrap: true,
      cell: (line) =>
        line.blockedBy.length === 0 ? (
          <span className={styles.soft}>{words.nothingWaiting[locale]}</span>
        ) : (
          <span className={styles.stack}>
            {line.blockedBy.map((identifier) => (
              // An address on the same page: next/link would add nothing to a fragment.
              <a key={identifier} href={`#${openQuestionAnchor(identifier)}`} className={styles.link}>
                {titles.get(identifier) ?? identifier}
              </a>
            ))}
          </span>
        ),
    },
  ];
  return (
    <DataTable
      caption={fillWords(words.caption[locale], { year: year.year })}
      columns={columns}
      rows={year.declaration}
      identify={(line) => line.identifier}
      primary="what"
      words={{
        actions: FINANCE_WORDS.table.actions[locale],
        loading: words.lineLoading[locale],
        sortBy: FINANCE_WORDS.table.sortBy[locale],
        ascending: FINANCE_WORDS.table.ascending[locale],
        descending: FINANCE_WORDS.table.descending[locale],
      }}
      density="compact"
    />
  );
}
