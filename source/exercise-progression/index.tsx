"use client";
import { Card } from "@sharadox/interface-web-library/card";
import { SkeletonValue } from "@sharadox/interface-web-library/skeleton-value";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { bestAmount } from "@sharadox/training-web-library/best-amount";
import { amountText } from "@sharadox/micael-pires-web-library/dose-text";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import type { ExerciseProgressionProperties } from "@sharadox/micael-pires-web-library/exercise-progression/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.training;

/**
 * The owner's progression in one exercise, from their encrypted records: the most done in one set on each day it was
 * trained, newest first, each new best marked.
 *
 * @example
 * <ExerciseProgression locale="en" program={plan.program} exercise={pushUp} />
 */
export function ExerciseProgression({ locale, program, exercise }: ExerciseProgressionProperties) {
  const { days, profile } = useHealthData();
  const fallback = (
    <Card title={words.progressionTitle[locale]} description={words.progressionDescription[locale]}>
      <SkeletonValue width="100%" />
    </Card>
  );
  const amounts = profile
    ? bestAmount(
        [...days.values()].map((day) => day.training),
        program,
        profile.programStartDate,
        exercise.identifier,
      ).toReversed()
    : [];
  return (
    <RecordsGate locale={locale} fallback={fallback}>
      <Card title={words.progressionTitle[locale]} description={words.progressionDescription[locale]}>
        {amounts.length === 0 ? (
          <p>{words.progressionEmpty[locale]}</p>
        ) : (
          <ul className={styles.list} aria-label={words.progressionTitle[locale]}>
            {amounts.map((entry) => (
              <li key={entry.date}>
                <span>{dateText(entry.date, locale, { day: "numeric", month: "short", year: "numeric" })}</span>
                <span>
                  {amountText(entry.amount, exercise.measure, locale)}{" "}
                  {entry.best && <StatusBadge tone="success">{words.best[locale]}</StatusBadge>}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </RecordsGate>
  );
}
