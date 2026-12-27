import type { ComponentType } from "react";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FirmTofuDrawing } from "@sharadox/micael-pires-web-library/food-drawing/firm-tofu";
import { TexturedSoyDrawing } from "@sharadox/micael-pires-web-library/food-drawing/textured-soy";
import { WhiteRiceDrawing } from "@sharadox/micael-pires-web-library/food-drawing/white-rice";
import { BrownRiceDrawing } from "@sharadox/micael-pires-web-library/food-drawing/brown-rice";
import { SpiralPastaDrawing } from "@sharadox/micael-pires-web-library/food-drawing/spiral-pasta";
import { SpaghettiDrawing } from "@sharadox/micael-pires-web-library/food-drawing/spaghetti";
import { MixedVegetablesDrawing } from "@sharadox/micael-pires-web-library/food-drawing/mixed-vegetables";
import { SpinachDrawing } from "@sharadox/micael-pires-web-library/food-drawing/spinach";
import { BlackBeansDrawing } from "@sharadox/micael-pires-web-library/food-drawing/black-beans";
import { FlaxSeedDrawing } from "@sharadox/micael-pires-web-library/food-drawing/flax-seed";
import { SunflowerSeedDrawing } from "@sharadox/micael-pires-web-library/food-drawing/sunflower-seed";
import { ChiaSeedDrawing } from "@sharadox/micael-pires-web-library/food-drawing/chia-seed";
import { PumpkinSeedDrawing } from "@sharadox/micael-pires-web-library/food-drawing/pumpkin-seed";
import { SesameSeedDrawing } from "@sharadox/micael-pires-web-library/food-drawing/sesame-seed";
import { BananaDrawing } from "@sharadox/micael-pires-web-library/food-drawing/banana";
import { KiwiDrawing } from "@sharadox/micael-pires-web-library/food-drawing/kiwi";
import { MandarinDrawing } from "@sharadox/micael-pires-web-library/food-drawing/mandarin";
import { CacaoPowderDrawing } from "@sharadox/micael-pires-web-library/food-drawing/cacao-powder";
import { CacaoBarDrawing } from "@sharadox/micael-pires-web-library/food-drawing/cacao-bar";
import { OatsDrawing } from "@sharadox/micael-pires-web-library/food-drawing/oats";
import { RedLentilsDrawing } from "@sharadox/micael-pires-web-library/food-drawing/red-lentils";
import { ChickpeasDrawing } from "@sharadox/micael-pires-web-library/food-drawing/chickpeas";
import { SoyDrinkDrawing } from "@sharadox/micael-pires-web-library/food-drawing/soy-drink";
import { IodizedSaltDrawing } from "@sharadox/micael-pires-web-library/food-drawing/iodized-salt";
import { NutritionalYeastDrawing } from "@sharadox/micael-pires-web-library/food-drawing/nutritional-yeast";
import { WalnutsDrawing } from "@sharadox/micael-pires-web-library/food-drawing/walnuts";
import { PeanutButterDrawing } from "@sharadox/micael-pires-web-library/food-drawing/peanut-butter";
import { FrozenBerriesDrawing } from "@sharadox/micael-pires-web-library/food-drawing/frozen-berries";
import { RedPepperDrawing } from "@sharadox/micael-pires-web-library/food-drawing/red-pepper";
import { SweetPotatoDrawing } from "@sharadox/micael-pires-web-library/food-drawing/sweet-potato";
import { PotatoDrawing } from "@sharadox/micael-pires-web-library/food-drawing/potato";
import { TahiniDrawing } from "@sharadox/micael-pires-web-library/food-drawing/tahini";
import { LemonDrawing } from "@sharadox/micael-pires-web-library/food-drawing/lemon";
import { CuminDrawing } from "@sharadox/micael-pires-web-library/food-drawing/cumin";
import { SmokedPaprikaDrawing } from "@sharadox/micael-pires-web-library/food-drawing/smoked-paprika";
import { TurmericDrawing } from "@sharadox/micael-pires-web-library/food-drawing/turmeric";
import { OreganoDrawing } from "@sharadox/micael-pires-web-library/food-drawing/oregano";
import { GingerDrawing } from "@sharadox/micael-pires-web-library/food-drawing/ginger";
import { SoySauceDrawing } from "@sharadox/micael-pires-web-library/food-drawing/soy-sauce";
import { OliveOilDrawing } from "@sharadox/micael-pires-web-library/food-drawing/olive-oil";
import { CrushedTomatoDrawing } from "@sharadox/micael-pires-web-library/food-drawing/crushed-tomato";

const FOOD_DRAWINGS: Readonly<Record<string, ComponentType<FoodDrawingProperties>>> = {
  "firm-tofu": FirmTofuDrawing,
  "textured-soy": TexturedSoyDrawing,
  "white-rice": WhiteRiceDrawing,
  "brown-rice": BrownRiceDrawing,
  "spiral-pasta": SpiralPastaDrawing,
  spaghetti: SpaghettiDrawing,
  "mixed-vegetables": MixedVegetablesDrawing,
  spinach: SpinachDrawing,
  "black-beans": BlackBeansDrawing,
  "flax-seed": FlaxSeedDrawing,
  "sunflower-seed": SunflowerSeedDrawing,
  "chia-seed": ChiaSeedDrawing,
  "pumpkin-seed": PumpkinSeedDrawing,
  "sesame-seed": SesameSeedDrawing,
  banana: BananaDrawing,
  kiwi: KiwiDrawing,
  mandarin: MandarinDrawing,
  "cacao-powder": CacaoPowderDrawing,
  "cacao-bar": CacaoBarDrawing,
  oats: OatsDrawing,
  "red-lentils": RedLentilsDrawing,
  chickpeas: ChickpeasDrawing,
  "soy-drink": SoyDrinkDrawing,
  "iodized-salt": IodizedSaltDrawing,
  "nutritional-yeast": NutritionalYeastDrawing,
  walnuts: WalnutsDrawing,
  "peanut-butter": PeanutButterDrawing,
  "frozen-berries": FrozenBerriesDrawing,
  "red-pepper": RedPepperDrawing,
  "sweet-potato": SweetPotatoDrawing,
  potato: PotatoDrawing,
  tahini: TahiniDrawing,
  lemon: LemonDrawing,
  cumin: CuminDrawing,
  "smoked-paprika": SmokedPaprikaDrawing,
  turmeric: TurmericDrawing,
  oregano: OreganoDrawing,
  ginger: GingerDrawing,
  "soy-sauce": SoySauceDrawing,
  "olive-oil": OliveOilDrawing,
  "crushed-tomato": CrushedTomatoDrawing,
};

/**
 * The drawing of a food, by the identifier its picture names (`picture.source`), or undefined when there is none.
 *
 * @example
 * const Drawing = foodDrawing("firm-tofu");
 * if (Drawing) return <Drawing title="Firm Tofu" />;
 */
export function foodDrawing(identifier: string): ComponentType<FoodDrawingProperties> | undefined {
  return Object.hasOwn(FOOD_DRAWINGS, identifier) ? FOOD_DRAWINGS[identifier] : undefined;
}
