import { createElement } from "react";
import Image from "next/image";
import { newTab } from "@sharadox/web-library/navigation/new-tab";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { PlanPictureProperties } from "@sharadox/micael-pires-web-library/plan-drawing/type";
import styles from "./index.module.scss";

/**
 * The picture of a food or a recipe: its original drawing (in the foreground's color, light and dark alike), or a
 * freely licensed photo with its credit, or nothing when there is none yet.
 *
 * @example
 * <PlanPicture locale="en" picture={recipe.picture} find={HEALTH_DRAWINGS.recipe} title={recipe.title.en} />
 */
export function PlanPicture({ locale, picture, find, title, className }: PlanPictureProperties) {
  if (picture.kind === "none") return null;
  if (picture.kind === "drawing") {
    const Drawing = find(picture.source);
    return Drawing ? (
      <figure className={`${styles.picture} ${className ?? ""}`}>
        {createElement(Drawing, { title: picture.alternative[locale] || title })}
      </figure>
    ) : null;
  }
  return (
    <figure className={`${styles.picture} ${className ?? ""}`}>
      <Image src={picture.source} alt={picture.alternative[locale]} width={640} height={480} />
      <figcaption>
        <a href={picture.address} {...newTab(picture.address)}>
          {fillWords(HEALTH_WORDS.nutrition.photoCredit[locale], { author: picture.author, license: picture.license })}
        </a>
      </figcaption>
    </figure>
  );
}
