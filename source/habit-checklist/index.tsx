"use client";
import { Card } from "@sharadox/interface-web-library/card";
import { Checkbox } from "@sharadox/interface-web-library/checkbox";
import { PendingMark } from "@sharadox/interface-web-library/pending-mark";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { setHabit } from "@sharadox/micael-pires-web-library/health-day-change";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { HabitChecklistProperties } from "@sharadox/micael-pires-web-library/habit-checklist/type";
import styles from "./index.module.scss";

/**
 * The day's habits that aren't meals (B12 as prescribed, iodized salt, sunlight, water, flax or chia), one checkbox
 * each with its time and why.
 *
 * @example
 * <HabitChecklist locale="en" date="2026-12-28" habits={plan.mealPlan.habits} />
 */
export function HabitChecklist({ locale, date, habits }: HabitChecklistProperties) {
  const { days, pending, changeDay } = useHealthData();
  const done = days.get(date)?.nutrition.habits ?? {};
  return (
    <Card title={HEALTH_WORDS.today.habitsTitle[locale]} description={HEALTH_WORDS.today.habitsDescription[locale]}>
      <ul className={styles.habits}>
        {habits.map((habit) => {
          const key = `${date}:habit:${habit.identifier}`;
          return (
            <li key={habit.identifier}>
              <div className={styles.row}>
                <Checkbox
                  label={habit.at ? `${habit.title[locale]} · ${habit.at}` : habit.title[locale]}
                  checked={done[habit.identifier] ?? false}
                  onChange={(event) =>
                    void changeDay(date, key, (day) => setHabit(day, habit.identifier, event.target.checked))
                  }
                />
                {pending.has(key) && <PendingMark label={HEALTH_WORDS.save.saving[locale]} />}
              </div>
              <p>{habit.description[locale]}</p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
