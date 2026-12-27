import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import { BANANA_BEFORE_TRAINING_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-before-training";
import { SMALL_OVERNIGHT_OATS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/small-overnight-oats";
import { CACAO_ENERGY_BALLS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/cacao-energy-balls";
import { BANANA_OAT_COOKIES_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-oat-cookies";
import { OVERNIGHT_OATS_KIWI_RECIPE } from "@sharadox/micael-pires-web-library/recipe/overnight-oats-kiwi";
import { CHOCOLATE_OVERNIGHT_OATS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/chocolate-overnight-oats";
import { POST_RUN_SMOOTHIE_RECIPE } from "@sharadox/micael-pires-web-library/recipe/post-run-smoothie";
import { TOFU_SCRAMBLE_POTATOES_RECIPE } from "@sharadox/micael-pires-web-library/recipe/tofu-scramble-potatoes";
import { BANANA_CACAO_BAKED_OATS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-cacao-baked-oats";
import { SEED_TRAIL_MIX_RECIPE } from "@sharadox/micael-pires-web-library/recipe/seed-trail-mix";
import { BANANA_PEANUT_BUTTER_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-peanut-butter";
import { HUMMUS_VEGETABLE_STICKS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/hummus-vegetable-sticks";
import { OAT_SEED_BARS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/oat-seed-bars";
import { USUAL_BOWL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/usual-bowl";
import { TEXTURED_SOY_RICE_BOWL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/textured-soy-rice-bowl";
import { PASTA_BLACK_BEANS_SPINACH_RECIPE } from "@sharadox/micael-pires-web-library/recipe/pasta-black-beans-spinach";
import { RED_LENTIL_SOUP_RECIPE } from "@sharadox/micael-pires-web-library/recipe/red-lentil-soup";
import { SPAGHETTI_SOY_BOLOGNESE_RECIPE } from "@sharadox/micael-pires-web-library/recipe/spaghetti-soy-bolognese";
import { CRISPY_SESAME_TOFU_RECIPE } from "@sharadox/micael-pires-web-library/recipe/crispy-sesame-tofu";
import { BLACK_BEAN_SWEET_POTATO_BOWL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/black-bean-sweet-potato-bowl";
import { RED_LENTIL_DAL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/red-lentil-dal";
import { CHICKPEA_POTATO_STEW_RECIPE } from "@sharadox/micael-pires-web-library/recipe/chickpea-potato-stew";

/**
 * Every recipe of the plan, Easy and Special, in the order of the day's meals.
 *
 * @example
 * import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";
 * RECIPE_LIST.filter((recipe) => recipe.style === "easy" && recipe.slots.includes("lunch"));
 */
export const RECIPE_LIST: readonly Recipe<"en" | "pt">[] = [
  BANANA_BEFORE_TRAINING_RECIPE,
  SMALL_OVERNIGHT_OATS_RECIPE,
  CACAO_ENERGY_BALLS_RECIPE,
  BANANA_OAT_COOKIES_RECIPE,
  OVERNIGHT_OATS_KIWI_RECIPE,
  CHOCOLATE_OVERNIGHT_OATS_RECIPE,
  POST_RUN_SMOOTHIE_RECIPE,
  TOFU_SCRAMBLE_POTATOES_RECIPE,
  BANANA_CACAO_BAKED_OATS_RECIPE,
  SEED_TRAIL_MIX_RECIPE,
  BANANA_PEANUT_BUTTER_RECIPE,
  HUMMUS_VEGETABLE_STICKS_RECIPE,
  OAT_SEED_BARS_RECIPE,
  USUAL_BOWL_RECIPE,
  TEXTURED_SOY_RICE_BOWL_RECIPE,
  PASTA_BLACK_BEANS_SPINACH_RECIPE,
  RED_LENTIL_SOUP_RECIPE,
  SPAGHETTI_SOY_BOLOGNESE_RECIPE,
  CRISPY_SESAME_TOFU_RECIPE,
  BLACK_BEAN_SWEET_POTATO_BOWL_RECIPE,
  RED_LENTIL_DAL_RECIPE,
  CHICKPEA_POTATO_STEW_RECIPE,
];
