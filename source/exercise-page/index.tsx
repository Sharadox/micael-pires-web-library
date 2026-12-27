import Link from "next/link";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import type { ExerciseVariation } from "@sharadox/training-web-library/exercise/type";
import { MovementFigure } from "@sharadox/training-web-library/movement-figure";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { doseText } from "@sharadox/micael-pires-web-library/dose-text";
import { ExerciseProgression } from "@sharadox/micael-pires-web-library/exercise-progression";
import { exercisePlaces } from "@sharadox/micael-pires-web-library/exercise-place";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import {
  EQUIPMENT_WORDS,
  HEALTH_WORDS,
  MUSCLE_WORDS,
  QUALITY_WORDS,
  WEEKDAY_WORDS,
} from "@sharadox/micael-pires-web-library/health-words";
import { SourceList } from "@sharadox/micael-pires-web-library/source-list";
import type { ExercisePageProperties } from "@sharadox/micael-pires-web-library/exercise-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.training;

function Variations({
  locale,
  plan,
  items,
}: {
  locale: HealthLocale;
  plan: HealthPlan;
  items: readonly ExerciseVariation<HealthLocale>[];
}) {
  return (
    <ul className={styles.variations}>
      {items.map((item, index) => {
        if ("text" in item) return <li key={index}>{item.text[locale]}</li>;
        const other = plan.exercises.find((exercise) => exercise.identifier === item.exercise);
        return (
          <li key={index}>
            {other ? (
              <Link href={`/${locale}/training/${other.identifier}`}>{other.title[locale]}</Link>
            ) : (
              item.exercise
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * One exercise's own page: its big moving drawing and its key positions still (the still ones only, for visitors who
 * prefer less motion), the steps, the usual mistakes, breathing and the knee note, the easier and harder versions
 * (linking each other), what it builds, the muscles and what it needs, where it is in the week with its dose in each
 * phase, the owner's progression in it (once the records are open) and its sources.
 *
 * @example
 * <ExercisePage locale="en" plan={HEALTH_PLAN} identifier="push-up" />
 */
export function ExercisePage({ locale, plan, identifier }: ExercisePageProperties) {
  const exercise = plan.exercises.find((item) => item.identifier === identifier);
  if (!exercise) throw new Error(`Unknown exercise "${identifier}".`);
  const title = exercise.title[locale];
  const places = exercisePlaces(plan.program, identifier);
  const sources = (exercise.sources ?? []).flatMap((source) =>
    plan.trainingSources.filter((item) => item.identifier === source),
  );
  const sections = [
    { id: "movement", title: words.movementTitle[locale] },
    { id: "steps", title: words.stepsTitle[locale] },
    { id: "mistakes", title: words.mistakesTitle[locale] },
    { id: "safety", title: words.safetyTitle[locale] },
    { id: "variations", title: words.variationsTitle[locale] },
    { id: "details", title: words.detailsTitle[locale] },
    { id: "week", title: words.placesTitle[locale] },
    { id: "progression", title: words.progressionTitle[locale] },
    ...(sources.length > 0 ? [{ id: "sources", title: words.sourcesTitle[locale] }] : []),
  ];
  return (
    <AreaShell
      locale={locale}
      area="training"
      sections={sections}
      heading={{
        title,
        description: exercise.description[locale],
        before: (
          <Button look="plain" icon="arrow-start" arrow={false} href={`/${locale}/training#exercises`}>
            {words.backToTraining[locale]}
          </Button>
        ),
      }}
    >
      <Section id="movement" title={words.movementTitle[locale]} description={words.movementDescription[locale]}>
        <div className={styles.figures}>
          <Card title={undefined}>
            <MovementFigure figure={exercise.figure} title={title} className={styles.big} animated />
          </Card>
          <Card title={words.stillPoses[locale]} description={words.stillPosesDescription[locale]}>
            <MovementFigure
              figure={exercise.figure}
              title={`${title}: ${words.stillPoses[locale]}`}
              className={styles.still}
              animated={false}
            />
          </Card>
        </div>
      </Section>
      <Section id="steps" title={words.stepsTitle[locale]} description={words.stepsDescription[locale]}>
        <Card title={undefined}>
          <ol className={styles.list}>
            {exercise.steps.map((step, index) => (
              <li key={index}>{step[locale]}</li>
            ))}
          </ol>
        </Card>
      </Section>
      <Section id="mistakes" title={words.mistakesTitle[locale]} description={words.mistakesDescription[locale]}>
        <Card title={undefined}>
          <ul className={styles.list}>
            {exercise.mistakes.map((mistake, index) => (
              <li key={index}>{mistake[locale]}</li>
            ))}
          </ul>
        </Card>
      </Section>
      <Section id="safety" title={words.safetyTitle[locale]} description={words.safetyDescription[locale]}>
        <div className={styles.pair}>
          <Card title={words.breathing[locale]} description={exercise.breathing[locale]} />
          <Card title={words.kneeNote[locale]} description={exercise.kneeNote[locale]} />
        </div>
      </Section>
      <Section id="variations" title={words.variationsTitle[locale]} description={words.variationsDescription[locale]}>
        <div className={styles.pair}>
          <Card title={words.easier[locale]} description={words.easierDescription[locale]}>
            <Variations locale={locale} plan={plan} items={exercise.easier} />
          </Card>
          <Card title={words.harder[locale]} description={words.harderDescription[locale]}>
            <Variations locale={locale} plan={plan} items={exercise.harder} />
          </Card>
        </div>
      </Section>
      <Section id="details" title={words.detailsTitle[locale]} description={words.detailsDescription[locale]}>
        <Card title={undefined}>
          <dl className={styles.terms}>
            <dt>{words.qualities[locale]}</dt>
            <dd>{exercise.qualities.map((quality) => QUALITY_WORDS[quality][locale]).join(", ")}</dd>
            <dt>{words.primaryMuscles[locale]}</dt>
            <dd>{exercise.muscles.primary.map((muscle) => MUSCLE_WORDS[muscle][locale]).join(", ")}</dd>
            {exercise.muscles.secondary.length > 0 && (
              <>
                <dt>{words.secondaryMuscles[locale]}</dt>
                <dd>{exercise.muscles.secondary.map((muscle) => MUSCLE_WORDS[muscle][locale]).join(", ")}</dd>
              </>
            )}
            <dt>{words.equipment[locale]}</dt>
            <dd>{exercise.equipment.map((item) => EQUIPMENT_WORDS[item][locale]).join(", ")}</dd>
            <dt>{words.measure[locale]}</dt>
            <dd>
              {words.measureNames[exercise.measure][locale]}
              {exercise.perSide && ` · ${words.perSide[locale]}`}
            </dd>
          </dl>
        </Card>
      </Section>
      <Section id="week" title={words.placesTitle[locale]} description={words.placesDescription[locale]}>
        {places.length === 0 ? (
          <Card title={undefined}>
            <p>{words.notInWeek[locale]}</p>
          </Card>
        ) : (
          <div className={styles.pair}>
            {places.map((place) => (
              <Card
                key={`${place.session.identifier}-${place.block.identifier}`}
                title={`${WEEKDAY_WORDS[place.weekday][locale]} · ${place.session.title[locale]}`}
                description={place.block.title[locale]}
              >
                <ul className={styles.doses}>
                  {place.doses.map(({ phase, dose }) => (
                    <li key={phase.identifier}>
                      <span>{phase.title[locale]}</span>
                      <span>{doseText(dose, exercise.measure, exercise.perSide, locale)}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        )}
      </Section>
      <Section
        id="progression"
        title={words.progressionTitle[locale]}
        description={words.progressionDescription[locale]}
        action={<EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />}
      >
        <ExerciseProgression locale={locale} program={plan.program} exercise={exercise} />
      </Section>
      {sources.length > 0 && (
        <Section id="sources" title={words.sourcesTitle[locale]} description={words.exerciseSourcesDescription[locale]}>
          <Card title={undefined}>
            <SourceList locale={locale} sources={sources} label={words.sourcesTitle[locale]} />
          </Card>
        </Section>
      )}
    </AreaShell>
  );
}
