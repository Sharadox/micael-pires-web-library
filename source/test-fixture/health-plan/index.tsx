import type { Exercise } from "@sharadox/training-web-library/exercise/type";
import type { MovementFigure } from "@sharadox/training-web-library/movement-figure/type";
import type { HealthDrawings, HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import type { HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";

const text = (en: string, pt = `${en} (pt)`) => ({ en, pt });

const stand = {
  hip: { x: 50, y: 54 },
  torso: 180,
  head: 180,
  arm: { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
};
const FIGURE: MovementFigure = {
  poses: [stand, { ...stand, torso: 160 }],
  duration: 2,
  facing: "right",
  props: [{ kind: "floor" }],
};

const exercise = (
  identifier: string,
  category: Exercise["category"],
  measure: Exercise["measure"],
  extra: Partial<Exercise<"en" | "pt"> & { sources: readonly string[] }> = {},
): Exercise<"en" | "pt"> => ({
  identifier,
  title: text(identifier.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())),
  description: text(`What ${identifier} is.`),
  category,
  qualities: ["strength", "endurance"],
  muscles: { primary: ["chest"], secondary: ["triceps"] },
  equipment: ["floor"],
  measure,
  perSide: false,
  steps: [text("First step."), text("Second step.")],
  mistakes: [text("A mistake, and its fix.")],
  breathing: text("Breathe out as you push."),
  easier: [],
  harder: [],
  kneeNote: text("Keep the knees soft."),
  figure: FIGURE,
  ...extra,
});

/** A small plan for tests: a push day and a run day, two phases, three recipes, three foods. */
export const PLAN: HealthPlan = {
  program: {
    identifier: "test",
    title: text("Test Program"),
    description: text("A test program."),
    phases: [
      { identifier: "base", title: text("Base"), description: text("Build the base."), weeks: [1, 3], deload: false },
      { identifier: "deload", title: text("Deload"), description: text("Lighter."), weeks: [4, 4], deload: true },
    ],
    week: [
      {
        weekday: 1,
        title: text("Monday"),
        sessions: [
          {
            identifier: "push-a",
            kind: "push",
            title: text("Push A"),
            description: text("Push day."),
            startsAt: "05:00",
            minutes: 40,
            blocks: [
              {
                identifier: "warm-up",
                title: text("Warm-Up"),
                description: text("Warm up."),
                format: "circuit",
                items: [{ exercise: "arm-circle", dose: { sets: 1, amount: 10, rest: 0 } }],
              },
              {
                identifier: "main",
                title: text("Main"),
                description: text("Main sets."),
                format: "straight",
                items: [
                  {
                    exercise: "push-up",
                    dose: {
                      base: { sets: 2, amount: [8, 12], rest: 90, reserve: 2 },
                      deload: { sets: 1, amount: 8, rest: 90 },
                    },
                    note: text("Slow down."),
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        weekday: 2,
        title: text("Tuesday"),
        sessions: [
          {
            identifier: "run-a",
            kind: "run",
            title: text("Run A"),
            description: text("Walk–run."),
            startsAt: "05:00",
            minutes: 30,
            blocks: [
              {
                identifier: "main",
                title: text("Main"),
                description: text("Run."),
                format: "straight",
                items: [{ exercise: "walk-run", dose: { sets: 1, amount: 20, rest: 0, runShare: 0.5 } }],
              },
            ],
          },
        ],
      },
      {
        weekday: 7,
        title: text("Sunday"),
        sessions: [
          {
            identifier: "rest",
            kind: "rest",
            title: text("Rest"),
            description: text("Rest."),
            startsAt: "05:00",
            minutes: 0,
            blocks: [],
          },
        ],
      },
    ],
  },
  exercises: [
    exercise("push-up", "push", "repetitions", {
      easier: [{ exercise: "wall-push-up" }, { text: text("Hands on a table.") }],
      harder: [{ exercise: "missing-one" }],
      sources: ["source-a"],
    }),
    exercise("wall-push-up", "push", "repetitions", { harder: [{ exercise: "push-up" }], perSide: true }),
    exercise("arm-circle", "warm-up", "repetitions"),
    exercise("walk-run", "cardio", "minutes", {
      qualities: ["cardio"],
      muscles: { primary: ["heart-and-lungs"], secondary: [] },
      equipment: ["outdoors"],
    }),
  ],
  trainingGuidance: [
    { identifier: "pain-rule", title: text("The Pain Rule"), paragraphs: [text("Stop at 4.")], sources: ["source-a"] },
  ],
  trainingSources: [
    {
      identifier: "source-a",
      title: "A Study",
      authors: "Someone A",
      publication: "A Journal",
      year: 2020,
      doi: "10.1/a",
      address: "https://doi.org/10.1/a",
      finding: text("What it found."),
    },
  ],
  mealPlan: {
    identifier: "test-day",
    title: text("Test Day"),
    description: text("A test day."),
    slots: [
      {
        identifier: "breakfast",
        title: text("Breakfast"),
        description: text("After training."),
        at: "06:30",
        easy: ["porridge"],
        special: ["baked-oats"],
      },
      {
        identifier: "lunch",
        title: text("Lunch"),
        description: text("Midday."),
        at: "12:00",
        easy: ["rice-and-beans"],
        special: [],
      },
    ],
    habits: [
      { identifier: "vitamin-b12", title: text("Vitamin B12"), description: text("As prescribed."), at: "06:30" },
      { identifier: "water", title: text("Water"), description: text("About 2 liters.") },
    ],
  },
  recipes: [
    {
      identifier: "porridge",
      title: text("Porridge"),
      description: text("Oats."),
      style: "easy",
      slots: ["breakfast"],
      picture: { kind: "drawing", source: "/porridge.svg", alternative: text("A bowl") },
      servings: 1,
      minutes: { active: 5, waiting: 0 },
      ingredients: [
        { food: "oats", grams: 80, words: text("1 cup") },
        { food: "tofu", grams: 20, words: text("a little"), optional: true },
      ],
      steps: [text("Cook.")],
      why: text("Fiber."),
      tips: [text("Batch it.")],
    },
    {
      identifier: "baked-oats",
      title: text("Baked Oats"),
      description: text("Baked."),
      style: "special",
      slots: ["breakfast"],
      picture: {
        kind: "photo",
        source: "/baked.jpg",
        alternative: text("Baked oats"),
        author: "A. Person",
        license: "CC BY 4.0",
        address: "https://example.org/photo",
      },
      servings: 2,
      minutes: { active: 10, waiting: 30 },
      ingredients: [{ food: "oats", grams: 160, words: text("2 cups") }],
      steps: [text("Bake.")],
      why: text("Tasty."),
      tips: [],
      keepsDays: 3,
    },
    {
      identifier: "rice-and-beans",
      title: text("Rice and Beans"),
      description: text("Classic."),
      style: "easy",
      slots: ["lunch"],
      picture: { kind: "none" },
      servings: 1,
      minutes: { active: 10, waiting: 0 },
      ingredients: [{ food: "black-beans", grams: 200, words: text("1 can") }],
      steps: [text("Heat.")],
      why: text("Protein."),
      tips: [],
    },
  ],
  foods: [
    {
      identifier: "oats",
      title: text("Oats"),
      description: text("Whole oats."),
      category: "grain",
      picture: { kind: "drawing", source: "/oats.svg", alternative: text("Oats") },
      state: "dry",
      per100Grams: { energyKilocalories: 380, proteinGrams: 13, fiberGrams: 10, ironMilligrams: 4 },
      portion: { grams: 50, words: text("half a cup") },
      why: text("Fiber and energy."),
      usual: true,
      source: "usda-food-data-central",
      storage: text("Dry and closed."),
    },
    {
      identifier: "tofu",
      title: text("Tofu"),
      description: text("Firm tofu."),
      category: "soy",
      picture: { kind: "none" },
      state: "as-sold",
      per100Grams: { energyKilocalories: 140, proteinGrams: 15, calciumMilligrams: 350 },
      portion: { grams: 100, words: text("half a block") },
      why: text("Protein."),
      usual: true,
      source: "usda-food-data-central",
    },
    {
      identifier: "black-beans",
      title: text("Black Beans"),
      description: text("Canned."),
      category: "legume",
      picture: { kind: "none" },
      state: "drained",
      per100Grams: { energyKilocalories: 130, proteinGrams: 8, fiberGrams: 7 },
      portion: { grams: 120, words: text("half a can") },
      why: text("Lysine."),
      usual: false,
      source: "insa-food-composition-table",
    },
  ],
  nutritionGuidance: [{ identifier: "iron", title: text("Iron"), paragraphs: [text("Vitamin C helps.")] }],
  nutritionSources: [
    {
      identifier: "source-b",
      title: "B Report",
      authors: "Institute B",
      publication: "Press B",
      year: 2011,
      address: "https://example.org/b",
    },
  ],
};

/** Drawings for tests: oats and the porridge have one; nothing else does. */
export const DRAWINGS: HealthDrawings = {
  food: (identifier) => (identifier === "oats" ? ({ title }) => <svg role="img" aria-label={title} /> : undefined),
  recipe: (identifier) =>
    identifier === "porridge" ? ({ title }) => <svg role="img" aria-label={title} /> : undefined,
};

/** A plausible, made-up profile (never the owner's numbers). */
export const PROFILE: HealthProfile = {
  version: 1,
  nutrition: {
    birthDate: "1990-03-10",
    sex: "male",
    heightCentimeters: 178,
    weightKilograms: 72,
    activityFactor: 1.3,
    trainingKilocalories: 300,
    goal: "maintain",
    diet: "vegan",
  },
  programStartDate: "2026-12-28",
};
