import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface RecipePhotoProperties {
  locale: HealthLocale;
  /** The recipe's identifier: one photo per recipe. */
  recipe: string;
  /** The recipe's title, for the photo's description. */
  title: string;
  /** The largest picture accepted, in bytes (5 MB unless set). */
  maximumBytes?: number;
}
