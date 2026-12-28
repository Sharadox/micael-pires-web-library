import type { HealthArea, HealthAreaKey } from "@sharadox/micael-pires-web-library/health-area/type";
import { FINANCE_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";

const { today, training, nutrition, progress, data } = HEALTH_WORDS;

/**
 * The six areas of application.micaelpires.com in order, each with its sections (their ids are the sections'
 * anchors): Today, Training, Nutrition, Progress, Finance and Data.
 *
 * @example
 * HEALTH_AREAS.map((area) => `/en${area.path}`); // ["/en", "/en/training", …]
 */
export const HEALTH_AREAS: readonly HealthArea[] = [
  {
    key: "today",
    path: "",
    ...HEALTH_WORDS.area.today,
    sections: [
      { id: "training", title: today.sessionsTitle },
      { id: "run", title: today.runTitle },
      { id: "meals", title: today.mealsTitle },
      { id: "habits", title: today.habitsTitle },
      { id: "nutrients", title: today.coverageTitle },
    ],
  },
  {
    key: "training",
    path: "/training",
    ...HEALTH_WORDS.area.training,
    sections: [
      { id: "week", title: training.weekTitle },
      { id: "phases", title: training.phasesTitle },
      { id: "exercises", title: training.libraryTitle },
      { id: "guidance", title: training.guidanceTitle },
      { id: "sources", title: training.sourcesTitle },
    ],
  },
  {
    key: "nutrition",
    path: "/nutrition",
    ...HEALTH_WORDS.area.nutrition,
    sections: [
      { id: "targets", title: nutrition.targetsTitle },
      { id: "meal-plan", title: nutrition.planTitle },
      { id: "recipes", title: nutrition.recipesTitle },
      { id: "foods", title: nutrition.foodsTitle },
      { id: "shopping", title: nutrition.shoppingTitle },
      { id: "guidance", title: nutrition.guidanceTitle },
      { id: "sources", title: nutrition.sourcesTitle },
    ],
  },
  {
    key: "progress",
    path: "/progress",
    ...HEALTH_WORDS.area.progress,
    sections: [
      { id: "streaks", title: progress.streaksTitle },
      { id: "sessions", title: progress.sessionsTitle },
      { id: "running", title: progress.runningTitle },
      { id: "ramp", title: progress.rampTitle },
      { id: "nutrients", title: progress.coverageTitle },
      { id: "body", title: progress.bodyTitle },
      { id: "progressions", title: progress.progressionsTitle },
      { id: "pain", title: progress.painTitle },
    ],
  },
  {
    key: "finance",
    path: "/finance",
    ...HEALTH_WORDS.area.finance,
    sections: [
      { id: "overview", title: FINANCE_WORDS.overview.title },
      { id: "holdings", title: FINANCE_WORDS.holdings.title },
      { id: "history", title: FINANCE_WORDS.history.title },
      { id: "taxes", title: FINANCE_WORDS.taxes.title },
      { id: "open-questions", title: FINANCE_WORDS.questions.title },
    ],
  },
  {
    key: "data",
    path: "/data",
    ...HEALTH_WORDS.area.data,
    sections: [
      { id: "profile", title: data.profileTitle },
      { id: "encryption", title: data.encryptionTitle },
      { id: "what-we-store", title: data.storeTitle },
      { id: "about", title: data.aboutTitle },
      { id: "sources", title: data.sourcesTitle },
    ],
  },
];

/**
 * One area by its key.
 *
 * @example
 * healthArea("training").path; // "/training"
 */
export function healthArea(key: HealthAreaKey): HealthArea {
  return HEALTH_AREAS.find((area) => area.key === key)!;
}
