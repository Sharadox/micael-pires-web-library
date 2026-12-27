import type { Food } from "@sharadox/nutrition-web-library/food/type";
import { FIRM_TOFU_FOOD } from "@sharadox/micael-pires-web-library/food/firm-tofu";
import { TEXTURED_SOY_FOOD } from "@sharadox/micael-pires-web-library/food/textured-soy";
import { WHITE_RICE_FOOD } from "@sharadox/micael-pires-web-library/food/white-rice";
import { BROWN_RICE_FOOD } from "@sharadox/micael-pires-web-library/food/brown-rice";
import { SPIRAL_PASTA_FOOD } from "@sharadox/micael-pires-web-library/food/spiral-pasta";
import { SPAGHETTI_FOOD } from "@sharadox/micael-pires-web-library/food/spaghetti";
import { MIXED_VEGETABLES_FOOD } from "@sharadox/micael-pires-web-library/food/mixed-vegetables";
import { SPINACH_FOOD } from "@sharadox/micael-pires-web-library/food/spinach";
import { BLACK_BEANS_FOOD } from "@sharadox/micael-pires-web-library/food/black-beans";
import { FLAX_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/flax-seed";
import { SUNFLOWER_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/sunflower-seed";
import { CHIA_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/chia-seed";
import { PUMPKIN_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/pumpkin-seed";
import { SESAME_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/sesame-seed";
import { BANANA_FOOD } from "@sharadox/micael-pires-web-library/food/banana";
import { KIWI_FOOD } from "@sharadox/micael-pires-web-library/food/kiwi";
import { MANDARIN_FOOD } from "@sharadox/micael-pires-web-library/food/mandarin";
import { CACAO_POWDER_FOOD } from "@sharadox/micael-pires-web-library/food/cacao-powder";
import { CACAO_BAR_FOOD } from "@sharadox/micael-pires-web-library/food/cacao-bar";
import { OATS_FOOD } from "@sharadox/micael-pires-web-library/food/oats";
import { RED_LENTILS_FOOD } from "@sharadox/micael-pires-web-library/food/red-lentils";
import { CHICKPEAS_FOOD } from "@sharadox/micael-pires-web-library/food/chickpeas";
import { SOY_DRINK_FOOD } from "@sharadox/micael-pires-web-library/food/soy-drink";
import { IODIZED_SALT_FOOD } from "@sharadox/micael-pires-web-library/food/iodized-salt";
import { NUTRITIONAL_YEAST_FOOD } from "@sharadox/micael-pires-web-library/food/nutritional-yeast";
import { WALNUTS_FOOD } from "@sharadox/micael-pires-web-library/food/walnuts";
import { PEANUT_BUTTER_FOOD } from "@sharadox/micael-pires-web-library/food/peanut-butter";
import { FROZEN_BERRIES_FOOD } from "@sharadox/micael-pires-web-library/food/frozen-berries";
import { RED_PEPPER_FOOD } from "@sharadox/micael-pires-web-library/food/red-pepper";
import { SWEET_POTATO_FOOD } from "@sharadox/micael-pires-web-library/food/sweet-potato";
import { POTATO_FOOD } from "@sharadox/micael-pires-web-library/food/potato";
import { TAHINI_FOOD } from "@sharadox/micael-pires-web-library/food/tahini";
import { LEMON_FOOD } from "@sharadox/micael-pires-web-library/food/lemon";
import { CUMIN_FOOD } from "@sharadox/micael-pires-web-library/food/cumin";
import { SMOKED_PAPRIKA_FOOD } from "@sharadox/micael-pires-web-library/food/smoked-paprika";
import { TURMERIC_FOOD } from "@sharadox/micael-pires-web-library/food/turmeric";
import { OREGANO_FOOD } from "@sharadox/micael-pires-web-library/food/oregano";
import { GINGER_FOOD } from "@sharadox/micael-pires-web-library/food/ginger";
import { SOY_SAUCE_FOOD } from "@sharadox/micael-pires-web-library/food/soy-sauce";
import { OLIVE_OIL_FOOD } from "@sharadox/micael-pires-web-library/food/olive-oil";
import { CRUSHED_TOMATO_FOOD } from "@sharadox/micael-pires-web-library/food/crushed-tomato";

/**
 * Every food of the plan: first the ones in the usual shopping (`usual: true`), then the ones the plan adds.
 *
 * @example
 * import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
 * FOOD_LIST.filter((food) => !food.usual).map((food) => food.title.en); // the shopping additions
 */
export const FOOD_LIST: readonly Food<"en" | "pt">[] = [
  FIRM_TOFU_FOOD,
  TEXTURED_SOY_FOOD,
  WHITE_RICE_FOOD,
  BROWN_RICE_FOOD,
  SPIRAL_PASTA_FOOD,
  SPAGHETTI_FOOD,
  MIXED_VEGETABLES_FOOD,
  SPINACH_FOOD,
  BLACK_BEANS_FOOD,
  FLAX_SEED_FOOD,
  SUNFLOWER_SEED_FOOD,
  CHIA_SEED_FOOD,
  PUMPKIN_SEED_FOOD,
  SESAME_SEED_FOOD,
  BANANA_FOOD,
  KIWI_FOOD,
  MANDARIN_FOOD,
  CACAO_POWDER_FOOD,
  CACAO_BAR_FOOD,
  OATS_FOOD,
  RED_LENTILS_FOOD,
  CHICKPEAS_FOOD,
  SOY_DRINK_FOOD,
  IODIZED_SALT_FOOD,
  NUTRITIONAL_YEAST_FOOD,
  WALNUTS_FOOD,
  PEANUT_BUTTER_FOOD,
  FROZEN_BERRIES_FOOD,
  RED_PEPPER_FOOD,
  SWEET_POTATO_FOOD,
  POTATO_FOOD,
  TAHINI_FOOD,
  LEMON_FOOD,
  CUMIN_FOOD,
  SMOKED_PAPRIKA_FOOD,
  TURMERIC_FOOD,
  OREGANO_FOOD,
  GINGER_FOOD,
  SOY_SAUCE_FOOD,
  OLIVE_OIL_FOOD,
  CRUSHED_TOMATO_FOOD,
];
