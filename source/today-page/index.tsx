"use client";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import { Skeleton } from "@sharadox/interface-web-library/skeleton";
import { SkeletonValue } from "@sharadox/interface-web-library/skeleton-value";
import { dayCoverage } from "@sharadox/nutrition-web-library/nutrient-coverage";
import { nutritionTargets } from "@sharadox/nutrition-web-library/nutrition-target";
import { programPhase } from "@sharadox/training-web-library/program-phase";
import { programWeek } from "@sharadox/training-web-library/program-week";
import { sessionsOn } from "@sharadox/training-web-library/sessions-on";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { CoverageList } from "@sharadox/micael-pires-web-library/coverage-list";
import { dateText } from "@sharadox/micael-pires-web-library/date-text";
import { HabitChecklist } from "@sharadox/micael-pires-web-library/habit-checklist";
import { healthArea } from "@sharadox/micael-pires-web-library/health-area";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { MealChecklist } from "@sharadox/micael-pires-web-library/meal-checklist";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import { RunEntry } from "@sharadox/micael-pires-web-library/run-entry";
import { SessionChecklist } from "@sharadox/micael-pires-web-library/session-checklist";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { TodayPageProperties } from "@sharadox/micael-pires-web-library/today-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.today;
/** The nutrients Today sums up; the rest are in Progress and Nutrition. */
const TODAY_NUTRIENTS = [
  "energyKilocalories",
  "proteinGrams",
  "fiberGrams",
  "alphaLinolenicAcidGrams",
  "lysineGrams",
  "ironMilligrams",
  "zincMilligrams",
  "calciumMilligrams",
  "iodineMicrograms",
  "vitaminB12Micrograms",
] as const;

/**
 * Today, as checklists: the date, the program week and phase, the day's training sessions (set by set, with pain and
 * effort and the stop guidance), a run entry on run days, the meals with their Easy or Special choice, the habits, and
 * how far the meals ticked so far go toward the daily targets. Everything about the owner is read from the encrypted
 * records once they are open; until then it says why it can't show them.
 *
 * @example
 * <TodayPage locale="en" plan={HEALTH_PLAN} />
 */
export function TodayPage({ locale, plan }: TodayPageProperties) {
  const { status, today, profile, days } = useHealthData();
  const badge = <EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />;
  const area = healthArea("today");
  const ready = status === "unlocked" && profile !== undefined && today !== "";
  const start = profile?.programStartDate ?? today;
  const week = ready ? programWeek(start, today) : 0;
  const phase = week >= 1 ? programPhase(plan.program, week) : undefined;
  const sessions = ready ? sessionsOn(plan.program, today, start).filter((session) => session.kind !== "rest") : [];
  const runDay = sessions.some((session) => session.kind === "run");
  const exercises = new Map(plan.exercises.map((exercise) => [exercise.identifier, exercise]));
  const sections = area.sections
    .filter((section) => runDay || section.id !== "run")
    .map((section) => ({ id: section.id, title: section.title[locale] }));

  const heading = (
    <p className={styles.date}>
      {today ? dateText(today, locale) : <SkeletonValue width="16em" />}
      {phase && ` · ${fillWords(words.week[locale], { week })} · ${phase.title[locale]}`}
    </p>
  );

  const fallback = <Skeleton label={HEALTH_WORDS.vault.loading[locale]} shape="cards" rows={3} />;
  let content;
  if (status !== "unlocked" || today === "") {
    content = (
      <RecordsGate locale={locale} fallback={fallback}>
        {fallback}
      </RecordsGate>
    );
  } else if (!profile) {
    content = (
      <Card
        title={words.profileTitle[locale]}
        description={words.profileDescription[locale]}
        action={
          <Button look="primary" href={`/${locale}/data#profile`}>
            {words.openProfile[locale]}
          </Button>
        }
      />
    );
  } else {
    let targets;
    try {
      targets = nutritionTargets(profile.nutrition, today);
    } catch {
      targets = undefined;
    }
    const nutrition = (days.get(today) ?? emptyHealthDay(today)).nutrition;
    content = (
      <>
        <Section
          id="training"
          title={words.sessionsTitle[locale]}
          description={words.sessionsDescription[locale]}
          action={badge}
        >
          <div className={styles.stack}>
            {week < 1 && (
              <Card
                title={words.restDay[locale]}
                description={fillWords(words.beforeStart[locale], { date: dateText(start, locale) })}
              />
            )}
            {phase && sessions.length === 0 && (
              <Card title={words.restDay[locale]} description={words.restDayDescription[locale]} />
            )}
            {phase &&
              sessions.map((session) => (
                <SessionChecklist
                  key={session.identifier}
                  locale={locale}
                  date={today}
                  session={session}
                  phase={phase}
                  exercises={exercises}
                />
              ))}
          </div>
        </Section>
        {runDay && (
          <Section id="run" title={words.runTitle[locale]} description={words.runDescription[locale]} action={badge}>
            <RunEntry locale={locale} date={today} />
          </Section>
        )}
        <Section
          id="meals"
          title={words.mealsTitle[locale]}
          description={words.mealsDescription[locale]}
          action={badge}
        >
          <MealChecklist locale={locale} date={today} mealPlan={plan.mealPlan} recipes={plan.recipes} />
        </Section>
        <Section
          id="habits"
          title={words.habitsTitle[locale]}
          description={words.habitsDescription[locale]}
          action={badge}
        >
          <HabitChecklist locale={locale} date={today} habits={plan.mealPlan.habits} />
        </Section>
        <Section
          id="nutrients"
          title={words.coverageTitle[locale]}
          description={words.coverageDescription[locale]}
          action={badge}
        >
          <Card title={undefined}>
            {targets ? (
              <CoverageList
                locale={locale}
                label={words.coverageTitle[locale]}
                coverage={dayCoverage(nutrition, { recipes: plan.recipes, foods: plan.foods }, targets.targets)}
                nutrients={TODAY_NUTRIENTS}
              />
            ) : (
              <p>{HEALTH_WORDS.data.tooYoung[locale]}</p>
            )}
          </Card>
        </Section>
      </>
    );
  }

  return (
    <AreaShell
      locale={locale}
      area="today"
      heading={{ ...titleOf(locale), before: heading }}
      sections={ready ? sections : []}
    >
      {content}
    </AreaShell>
  );
}

const titleOf = (locale: TodayPageProperties["locale"]) => ({
  title: HEALTH_WORDS.area.today.title[locale],
  description: HEALTH_WORDS.area.today.description[locale],
});
