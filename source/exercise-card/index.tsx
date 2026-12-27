import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { MovementFigure } from "@sharadox/training-web-library/movement-figure";
import { HEALTH_WORDS, MUSCLE_WORDS, QUALITY_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { ExerciseCardProperties } from "@sharadox/micael-pires-web-library/exercise-card/type";
import styles from "./index.module.scss";

/**
 * One exercise of the library: its moving drawing, title, description, what it builds, its main muscles, and a link
 * to its page.
 *
 * @example
 * <ExerciseCard locale="en" exercise={pushUp} />
 */
export function ExerciseCard({ locale, exercise }: ExerciseCardProperties) {
  const title = exercise.title[locale];
  return (
    <Card title={title} description={exercise.description[locale]}>
      <div className={styles.body}>
        <MovementFigure figure={exercise.figure} title={title} className={styles.figure} />
        <div className={styles.badges}>
          {exercise.qualities.map((quality) => (
            <StatusBadge key={quality} tone="neutral">
              {QUALITY_WORDS[quality][locale]}
            </StatusBadge>
          ))}
        </div>
        <p className={styles.muscles}>
          {HEALTH_WORDS.training.primaryMuscles[locale]}:{" "}
          {exercise.muscles.primary.map((muscle) => MUSCLE_WORDS[muscle][locale]).join(", ")}
        </p>
        <Button
          look="secondary"
          href={`/${locale}/training/${exercise.identifier}`}
          aria-label={`${HEALTH_WORDS.training.open[locale]}: ${title}`}
        >
          {HEALTH_WORDS.training.open[locale]}
        </Button>
      </div>
    </Card>
  );
}
