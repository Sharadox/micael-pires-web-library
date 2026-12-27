import type { ComponentType } from "react";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { BananaBeforeTrainingDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/banana-before-training";
import { SmallOvernightOatsDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/small-overnight-oats";
import { CacaoEnergyBallsDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/cacao-energy-balls";
import { BananaOatCookiesDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/banana-oat-cookies";
import { OvernightOatsKiwiDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/overnight-oats-kiwi";
import { ChocolateOvernightOatsDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/chocolate-overnight-oats";
import { PostRunSmoothieDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/post-run-smoothie";
import { TofuScramblePotatoesDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/tofu-scramble-potatoes";
import { BananaCacaoBakedOatsDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/banana-cacao-baked-oats";
import { SeedTrailMixDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/seed-trail-mix";
import { BananaPeanutButterDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/banana-peanut-butter";
import { HummusVegetableSticksDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/hummus-vegetable-sticks";
import { OatSeedBarsDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/oat-seed-bars";
import { UsualBowlDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/usual-bowl";
import { TexturedSoyRiceBowlDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/textured-soy-rice-bowl";
import { PastaBlackBeansSpinachDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/pasta-black-beans-spinach";
import { RedLentilSoupDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/red-lentil-soup";
import { SpaghettiSoyBologneseDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/spaghetti-soy-bolognese";
import { CrispySesameTofuDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/crispy-sesame-tofu";
import { BlackBeanSweetPotatoBowlDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/black-bean-sweet-potato-bowl";
import { RedLentilDalDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/red-lentil-dal";
import { ChickpeaPotatoStewDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing/chickpea-potato-stew";

const RECIPE_DRAWINGS: Readonly<Record<string, ComponentType<FoodDrawingProperties>>> = {
  "banana-before-training": BananaBeforeTrainingDrawing,
  "small-overnight-oats": SmallOvernightOatsDrawing,
  "cacao-energy-balls": CacaoEnergyBallsDrawing,
  "banana-oat-cookies": BananaOatCookiesDrawing,
  "overnight-oats-kiwi": OvernightOatsKiwiDrawing,
  "chocolate-overnight-oats": ChocolateOvernightOatsDrawing,
  "post-run-smoothie": PostRunSmoothieDrawing,
  "tofu-scramble-potatoes": TofuScramblePotatoesDrawing,
  "banana-cacao-baked-oats": BananaCacaoBakedOatsDrawing,
  "seed-trail-mix": SeedTrailMixDrawing,
  "banana-peanut-butter": BananaPeanutButterDrawing,
  "hummus-vegetable-sticks": HummusVegetableSticksDrawing,
  "oat-seed-bars": OatSeedBarsDrawing,
  "usual-bowl": UsualBowlDrawing,
  "textured-soy-rice-bowl": TexturedSoyRiceBowlDrawing,
  "pasta-black-beans-spinach": PastaBlackBeansSpinachDrawing,
  "red-lentil-soup": RedLentilSoupDrawing,
  "spaghetti-soy-bolognese": SpaghettiSoyBologneseDrawing,
  "crispy-sesame-tofu": CrispySesameTofuDrawing,
  "black-bean-sweet-potato-bowl": BlackBeanSweetPotatoBowlDrawing,
  "red-lentil-dal": RedLentilDalDrawing,
  "chickpea-potato-stew": ChickpeaPotatoStewDrawing,
};

/**
 * The drawing of a recipe, by the identifier its picture names (`picture.source`), or undefined when there is none.
 *
 * @example
 * const Drawing = recipeDrawing("usual-bowl");
 * if (Drawing) return <Drawing title="The Usual Bowl" />;
 */
export function recipeDrawing(identifier: string): ComponentType<FoodDrawingProperties> | undefined {
  return Object.hasOwn(RECIPE_DRAWINGS, identifier) ? RECIPE_DRAWINGS[identifier] : undefined;
}
