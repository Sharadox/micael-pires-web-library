"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { averageCoverage, coverageStreak, habitStreak } from "@sharadox/nutrition-web-library/nutrient-coverage";
import { nutritionTargets } from "@sharadox/nutrition-web-library/nutrition-target";
import { bestAmount } from "@sharadox/training-web-library/best-amount";
import { completionRate } from "@sharadox/training-web-library/completion-rate";
import { painFlags } from "@sharadox/training-web-library/pain-flags";
import { rampCheck } from "@sharadox/training-web-library/ramp-check";
import { runTotals } from "@sharadox/training-web-library/run-totals";
import { runningRamp } from "@sharadox/training-web-library/running-ramp";
import { sessionsPerWeek } from "@sharadox/training-web-library/sessions-per-week";
import { streak } from "@sharadox/training-web-library/streak";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { BarChart } from "@sharadox/micael-pires-web-library/bar-chart";
import { BodyEntry } from "@sharadox/micael-pires-web-library/body-entry";
import { CoverageList } from "@sharadox/micael-pires-web-library/coverage-list";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { amountText } from "@sharadox/micael-pires-web-library/dose-text";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { LineChart } from "@sharadox/micael-pires-web-library/line-chart";
import { paceText } from "@sharadox/micael-pires-web-library/pace-text";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { ProgressPageProperties } from "@sharadox/micael-pires-web-library/progress-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.progress;
const REGION = { en: "en-US", pt: "pt-PT" } as const;
const DAY = 86_400_000;

const shortDate = (date: string, locale: ProgressPageProperties["locale"]) =>
  dateText(date, locale, { day: "numeric", month: "short" });
const daysBefore = (date: string, count: number) => new Date(Date.parse(date) - count * DAY).toISOString().slice(0, 10);

/**
 * The Progress area, from the owner's encrypted records (read and summed on the device): streaks and the share of
 * sessions done, sessions per week, running distance and pace, the plan's running ramp against a 10% rise, nutrient
 * coverage over 7 and 30 days, body measurements (with the form to add one), the best set of each exercise, and pain
 * flags. Every chart is drawn in the text's color, with its numbers written and in a table.
 *
 * @example
 * <ProgressPage locale="en" plan={HEALTH_PLAN} />
 */
export function ProgressPage({ locale, plan }: ProgressPageProperties) {
  const { days: dayMap, profile, today } = useHealthData();
  const region = REGION[locale];
  const badge = <EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />;
  const days = [...dayMap.values()].sort((first, second) => first.date.localeCompare(second.date));
  const training = days.map((day) => day.training);
  const nutrition = days.map((day) => day.nutrition);
  const start = profile?.programStartDate;
  const counted = (count: number) => fillWords(words.days[locale], { count });
  const gated = (children: ReactNode) => (
    <RecordsGate
      locale={locale}
      fallback={<Skeleton label={HEALTH_WORDS.vault.loading[locale]} shape="cards" rows={1} />}
    >
      {children}
    </RecordsGate>
  );
  const profileNote = (
    <Card title={undefined}>
      <p className={styles.note}>{words.noProfile[locale]}</p>
    </Card>
  );
  const needsProfile = (children: () => ReactNode) => (start && today ? children() : profileNote);

  const programWeeks = Math.max(...plan.program.phases.map((phase) => phase.weeks[1]));
  const ramp = rampCheck(runningRamp(plan.program, plan.exercises, programWeeks));
  const flagged = ramp.find((week) => week.flagged);
  const sessionTitle = (identifier: string) =>
    plan.program.week.flatMap((day) => day.sessions).find((session) => session.identifier === identifier)?.title[
      locale
    ] ?? identifier;

  return (
    <AreaShell locale={locale} area="progress">
      <Section
        id="streaks"
        title={words.streaksTitle[locale]}
        description={words.streaksDescription[locale]}
        action={badge}
      >
        {gated(
          needsProfile(() => {
            const rate = completionRate(training, plan.program, start!, today);
            return (
              <div className={styles.grid}>
                <Card title={words.trainingStreak[locale]} description={words.streakDescription[locale]}>
                  <p className={styles.number}>{counted(streak(training, plan.program, start!, today))}</p>
                </Card>
                <Card title={words.mealStreak[locale]} description={words.streakDescription[locale]}>
                  <p className={styles.number}>{counted(coverageStreak(nutrition, plan.mealPlan, today))}</p>
                </Card>
                <Card title={words.completion[locale]} description={words.completionDescription[locale]}>
                  <p className={styles.number}>{rate === null ? "–" : `${Math.round(rate * 100)}%`}</p>
                </Card>
                {plan.mealPlan.habits.map((habit) => (
                  <Card
                    key={habit.identifier}
                    title={habit.title[locale]}
                    description={words.habitStreakDescription[locale]}
                  >
                    <p className={styles.number}>{counted(habitStreak(nutrition, habit.identifier, today))}</p>
                  </Card>
                ))}
              </div>
            );
          }),
        )}
      </Section>
      <Section
        id="sessions"
        title={words.sessionsTitle[locale]}
        description={words.sessionsDescription[locale]}
        action={badge}
      >
        {gated(
          needsProfile(() => (
            <Card title={undefined}>
              <BarChart
                label={words.sessionsTitle[locale]}
                columns={[words.week[locale], words.done[locale], words.planned[locale]]}
                empty={words.empty[locale]}
                bars={sessionsPerWeek(training, plan.program, start!, today)
                  .slice(-12)
                  .map((week) => ({
                    key: week.week,
                    label: week.week.slice(-3),
                    value: week.done,
                    valueText: `${week.done}/${week.planned}`,
                    reference: week.planned,
                  }))}
              />
            </Card>
          )),
        )}
      </Section>
      <Section
        id="running"
        title={words.runningTitle[locale]}
        description={words.runningDescription[locale]}
        action={badge}
      >
        {gated(
          (() => {
            const weeks = runTotals(training).slice(-12);
            const meters = weeks.reduce((total, week) => total + week.meters, 0);
            const seconds = weeks.reduce((total, week) => total + week.seconds, 0);
            const kilometers = (value: number) =>
              new Intl.NumberFormat(region, { maximumFractionDigits: 1 }).format(value / 1000);
            return (
              <div className={styles.stack}>
                <Card title={words.averagePace[locale]} description={words.runningDescription[locale]}>
                  <p className={styles.number}>{meters > 0 ? paceText(meters, seconds) : "–"}</p>
                </Card>
                <Card title={words.kilometers[locale]} description={words.kilometersDescription[locale]}>
                  <BarChart
                    label={words.kilometers[locale]}
                    columns={[words.week[locale], words.kilometers[locale]]}
                    empty={words.empty[locale]}
                    bars={weeks.map((week) => ({
                      key: week.week,
                      label: week.week.slice(-3),
                      value: week.meters,
                      valueText: kilometers(week.meters),
                    }))}
                  />
                </Card>
              </div>
            );
          })(),
        )}
      </Section>
      <Section id="ramp" title={words.rampTitle[locale]} description={words.rampDescription[locale]}>
        <Card title={undefined}>
          <p className={styles.note}>
            {flagged ? fillWords(words.rampFlagged[locale], { week: flagged.week }) : words.rampFine[locale]}
          </p>
          <BarChart
            label={words.rampTitle[locale]}
            columns={[words.week[locale], words.minutes[locale]]}
            empty={words.empty[locale]}
            bars={ramp.map((week) => ({
              key: String(week.week),
              label: String(week.week),
              value: week.minutes,
              valueText: String(Math.round(week.minutes)),
            }))}
          />
        </Card>
      </Section>
      <Section
        id="nutrients"
        title={words.coverageTitle[locale]}
        description={words.coverageDescription[locale]}
        action={badge}
      >
        {gated(
          (() => {
            if (!profile || !today) return profileNote;
            let targets;
            try {
              targets = nutritionTargets(profile.nutrition, today).targets;
            } catch {
              return (
                <Card title={undefined}>
                  <p className={styles.note}>{HEALTH_WORDS.data.tooYoung[locale]}</p>
                </Card>
              );
            }
            const context = { recipes: plan.recipes, foods: plan.foods };
            return (
              <div className={styles.pair}>
                {[7, 30].map((count) => {
                  const from = daysBefore(today, count - 1);
                  const recent = nutrition.filter((day) => day.date >= from && day.date <= today);
                  const title = fillWords(words.lastDays[locale], { count });
                  return (
                    <Card key={count} title={title} description={counted(recent.length)}>
                      {recent.length === 0 ? (
                        <p className={styles.note}>{words.emptyDescription[locale]}</p>
                      ) : (
                        <CoverageList
                          locale={locale}
                          label={title}
                          coverage={averageCoverage(recent, context, targets)}
                        />
                      )}
                    </Card>
                  );
                })}
              </div>
            );
          })(),
        )}
      </Section>
      <Section id="body" title={words.bodyTitle[locale]} description={words.bodyDescription[locale]} action={badge}>
        {gated(
          <div className={styles.stack}>
            <BodyEntry locale={locale} />
            <div className={styles.pair}>
              {(
                [
                  ["weightKilograms", words.weight[locale], "kg"],
                  ["waistCentimeters", words.waist[locale], "cm"],
                  ["restingHeartRate", words.restingHeartRate[locale], words.beats[locale]],
                ] as const
              ).map(([field, title, unit]) => (
                <Card key={field} title={title} description={words.measureDescription[field][locale]}>
                  <LineChart
                    label={title}
                    columns={[words.date[locale], title]}
                    empty={words.empty[locale]}
                    points={days
                      .filter((day) => day.body?.[field] !== undefined)
                      .map((day) => ({
                        key: day.date,
                        label: shortDate(day.date, locale),
                        value: day.body![field]!,
                        valueText: `${new Intl.NumberFormat(region, { maximumFractionDigits: 1 }).format(day.body![field]!)} ${unit}`,
                      }))}
                  />
                </Card>
              ))}
            </div>
          </div>,
        )}
      </Section>
      <Section
        id="progressions"
        title={words.progressionsTitle[locale]}
        description={words.progressionsDescription[locale]}
        action={badge}
      >
        {gated(
          needsProfile(() => {
            const bests = plan.exercises
              .map((exercise) => {
                const amounts = bestAmount(training, plan.program, start!, exercise.identifier).filter(
                  (entry) => entry.best,
                );
                return { exercise, best: amounts.at(-1) };
              })
              .filter((entry) => entry.best !== undefined);
            return (
              <Card title={undefined}>
                {bests.length === 0 ? (
                  <p className={styles.note}>{words.emptyDescription[locale]}</p>
                ) : (
                  <ul className={styles.list} aria-label={words.progressionsTitle[locale]}>
                    {bests.map(({ exercise, best }) => (
                      <li key={exercise.identifier}>
                        <Link href={`/${locale}/training/${exercise.identifier}`}>{exercise.title[locale]}</Link>
                        <span>
                          {amountText(best!.amount, exercise.measure, locale)} · {shortDate(best!.date, locale)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            );
          }),
        )}
      </Section>
      <Section id="pain" title={words.painTitle[locale]} description={words.painDescription[locale]} action={badge}>
        {gated(
          (() => {
            const flags = painFlags(training).toReversed();
            return (
              <Card title={undefined}>
                {flags.length === 0 ? (
                  <p className={styles.note}>{words.noPain[locale]}</p>
                ) : (
                  <ul className={styles.list} aria-label={words.painTitle[locale]}>
                    {flags.map((flag) => (
                      <li key={`${flag.date}-${flag.session}`}>
                        <span>
                          {shortDate(flag.date, locale)} · {sessionTitle(flag.session)}
                        </span>
                        <StatusBadge tone={flag.pain >= 6 ? "danger" : "warning"}>
                          {fillWords(words.pain[locale], { pain: flag.pain })}
                        </StatusBadge>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            );
          })(),
        )}
      </Section>
    </AreaShell>
  );
}
