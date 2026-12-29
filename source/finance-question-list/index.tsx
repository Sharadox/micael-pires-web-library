import { Card } from "@sharadox/interface-web-library/card";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { centsOf } from "@sharadox/micael-pires-web-library/finance-decimal";
import { openQuestionAnchor } from "@sharadox/micael-pires-web-library/finance-question-anchor";
import { listOpenQuestions } from "@sharadox/micael-pires-web-library/finance-open-question";
import { openQuestionText } from "@sharadox/micael-pires-web-library/finance-open-question-text";
import { euroText, quantityText } from "@sharadox/micael-pires-web-library/finance-text";
import { FINANCE_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import type { FinanceQuestionListProperties } from "@sharadox/micael-pires-web-library/finance-question-list/type";
import styles from "./index.module.scss";

const words = FINANCE_WORDS.questions;

/**
 * The Open Questions: one card per thing the record can't settle alone (its title and what is known, worded in the
 * page's language by `openQuestionText`, and its date,
 * asset, quantity and amount when the record has them), dated ones newest first, each at its own address
 * (`openQuestionAnchor`) for the Taxes section's links.
 *
 * @example
 * <FinanceQuestionList locale="en" summary={summary} />
 */
export function FinanceQuestionList({ locale, summary }: FinanceQuestionListProperties) {
  if (!summary) return <Skeleton label={FINANCE_WORDS.state.loading[locale]} shape="cards" rows={2} />;
  const questions = listOpenQuestions(summary);
  if (questions.length === 0) return <p className={styles.note}>{words.none[locale]}</p>;
  return (
    <div className={styles.grid}>
      {questions.map((question) => {
        const { title, detail } = openQuestionText(question, locale);
        return (
          <div key={question.identifier} id={openQuestionAnchor(question.identifier)} className={styles.place}>
            <Card title={title} description={detail}>
              <dl className={styles.terms}>
                {question.date && (
                  <>
                    <dt>{words.date[locale]}</dt>
                    <dd>{dateText(question.date, locale, { day: "numeric", month: "short", year: "numeric" })}</dd>
                  </>
                )}
                {question.asset && (
                  <>
                    <dt>{words.asset[locale]}</dt>
                    <dd>{question.asset}</dd>
                  </>
                )}
                {question.quantity && (
                  <>
                    <dt>{words.quantity[locale]}</dt>
                    <dd>{quantityText(question.quantity, locale)}</dd>
                  </>
                )}
                {question.amountEur && (
                  <>
                    <dt>{words.amount[locale]}</dt>
                    <dd>{euroText(centsOf(question.amountEur), locale)}</dd>
                  </>
                )}
              </dl>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
