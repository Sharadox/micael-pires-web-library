import type { DailyHabit } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface HabitChecklistProperties {
  locale: HealthLocale;
  date: string;
  habits: readonly DailyHabit<HealthLocale>[];
}
