import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { FOOD_CATEGORY_WORDS, HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { PlanPicture } from "@sharadox/micael-pires-web-library/plan-drawing";
import type { FoodCardProperties } from "@sharadox/micael-pires-web-library/food-card/type";
import styles from "./index.module.scss";

/**
 * One food of the plan: its drawing, title, description, its aisle, whether it is already in the owner's shopping
 * or was added by the plan, and a link to its page.
 *
 * @example
 * <FoodCard locale="en" food={oats} drawing={HEALTH_DRAWINGS.food} />
 */
export function FoodCard({ locale, food, drawing }: FoodCardProperties) {
  const title = food.title[locale];
  return (
    <Card title={title} description={food.description[locale]}>
      <div className={styles.body}>
        <PlanPicture locale={locale} picture={food.picture} find={drawing} title={title} className={styles.picture} />
        <div className={styles.badges}>
          <StatusBadge tone="neutral">{FOOD_CATEGORY_WORDS[food.category][locale]}</StatusBadge>
          <StatusBadge tone={food.usual ? "success" : "info"}>
            {(food.usual ? HEALTH_WORDS.nutrition.usual : HEALTH_WORDS.nutrition.added)[locale]}
          </StatusBadge>
        </div>
        <Button
          look="secondary"
          href={`/${locale}/nutrition/food/${food.identifier}`}
          aria-label={`${HEALTH_WORDS.training.open[locale]}: ${title}`}
        >
          {HEALTH_WORDS.training.open[locale]}
        </Button>
      </div>
    </Card>
  );
}
