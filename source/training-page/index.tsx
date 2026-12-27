import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import type { ExerciseCategory } from "@sharadox/training-web-library/exercise/type";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { ExerciseCard } from "@sharadox/micael-pires-web-library/exercise-card";
import { GuidanceList } from "@sharadox/micael-pires-web-library/guidance-list";
import {
  CATEGORY_DESCRIPTIONS,
  CATEGORY_WORDS,
  HEALTH_WORDS,
  WEEKDAY_WORDS,
} from "@sharadox/micael-pires-web-library/health-words";
import { PhaseMark } from "@sharadox/micael-pires-web-library/phase-mark";
import { ProgramPosition } from "@sharadox/micael-pires-web-library/program-position";
import { SourceList } from "@sharadox/micael-pires-web-library/source-list";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { TrainingPageProperties } from "@sharadox/micael-pires-web-library/training-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.training;
const CATEGORIES: readonly ExerciseCategory[] = [
  "warm-up",
  "push",
  "pull",
  "legs",
  "core",
  "cardio",
  "agility",
  "mobility",
  "prehab",
];
const WEEKDAYS = [1, 2, 3, 4, 5, 6, 7] as const;

/**
 * The Training area: the week (each day's sessions, start times and minutes), the phases (and where the owner is,
 * from their encrypted profile), the exercise library by category, the guidance and the sources. All of it but the
 * owner's place is the plan itself, the same for everyone: rendered on the server.
 *
 * @example
 * <TrainingPage locale="en" plan={HEALTH_PLAN} />
 */
export function TrainingPage({ locale, plan }: TrainingPageProperties) {
  const { program } = plan;
  return (
    <AreaShell locale={locale} area="training">
      <Section id="week" title={words.weekTitle[locale]} description={words.weekDescription[locale]}>
        <div className={styles.grid}>
          {WEEKDAYS.map((weekday) => {
            const sessions = (program.week.find((day) => day.weekday === weekday)?.sessions ?? []).filter(
              (session) => session.kind !== "rest",
            );
            const minutes = sessions.reduce((total, session) => total + session.minutes, 0);
            return (
              <Card
                key={weekday}
                title={WEEKDAY_WORDS[weekday][locale]}
                description={
                  sessions.length > 0
                    ? fillWords(words.minutesValue[locale], { minutes })
                    : HEALTH_WORDS.today.restDay[locale]
                }
              >
                {sessions.length > 0 && (
                  <ul className={styles.sessions}>
                    {sessions.map((session) => (
                      <li key={session.identifier}>
                        <strong>{session.title[locale]}</strong>
                        <span>
                          {session.startsAt} · {fillWords(words.minutesValue[locale], { minutes: session.minutes })}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            );
          })}
        </div>
      </Section>
      <Section
        id="phases"
        title={words.phasesTitle[locale]}
        description={words.phasesDescription[locale]}
        action={<EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />}
      >
        <div className={styles.stack}>
          <ProgramPosition locale={locale} program={program} />
          <div className={styles.grid}>
            {program.phases.map((phase) => (
              <Card key={phase.identifier} title={phase.title[locale]} description={phase.description[locale]}>
                <div className={styles.phase}>
                  <StatusBadge tone="neutral">
                    {fillWords(words.weeks[locale], { from: phase.weeks[0], to: phase.weeks[1] })}
                  </StatusBadge>
                  {phase.deload && <StatusBadge tone="info">{words.deload[locale]}</StatusBadge>}
                  <PhaseMark locale={locale} program={program} phase={phase.identifier} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>
      <Section id="exercises" title={words.libraryTitle[locale]} description={words.libraryDescription[locale]}>
        {CATEGORIES.map((category) => {
          const exercises = plan.exercises.filter((exercise) => exercise.category === category);
          if (exercises.length === 0) return null;
          return (
            <Section
              key={category}
              id={`category-${category}`}
              level={3}
              title={CATEGORY_WORDS[category][locale]}
              description={CATEGORY_DESCRIPTIONS[category][locale]}
            >
              <div className={styles.grid}>
                {exercises.map((exercise) => (
                  <ExerciseCard key={exercise.identifier} locale={locale} exercise={exercise} />
                ))}
              </div>
            </Section>
          );
        })}
      </Section>
      <Section id="guidance" title={words.guidanceTitle[locale]} description={words.guidanceDescription[locale]}>
        <GuidanceList locale={locale} guidance={plan.trainingGuidance} sources={plan.trainingSources} />
      </Section>
      <Section id="sources" title={words.sourcesTitle[locale]} description={words.sourcesDescription[locale]}>
        <Card>
          <SourceList locale={locale} sources={plan.trainingSources} label={words.sourcesTitle[locale]} />
        </Card>
      </Section>
    </AreaShell>
  );
}
