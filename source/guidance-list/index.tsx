import { Card } from "@sharadox/interface-web-library/card";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { GuidanceListProperties } from "@sharadox/micael-pires-web-library/guidance-list/type";
import styles from "./index.module.scss";

/**
 * The plan's short guidance texts, one card each: its title, its paragraphs, and the sources it leans on (linking to
 * them in the page's source list).
 *
 * @example
 * <GuidanceList locale="en" guidance={plan.trainingGuidance} sources={plan.trainingSources} />
 */
export function GuidanceList({ locale, guidance, sources = [] }: GuidanceListProperties) {
  return (
    <div className={styles.list}>
      {guidance.map((item) => {
        const [first, ...rest] = item.paragraphs;
        const cited = (item.sources ?? []).flatMap((identifier) =>
          sources.filter((source) => source.identifier === identifier),
        );
        return (
          <Card key={item.identifier} title={item.title[locale]} description={first?.[locale] ?? null}>
            <div className={styles.text} id={`guidance-${item.identifier}`}>
              {rest.map((paragraph, index) => (
                <p key={index}>{paragraph[locale]}</p>
              ))}
              {cited.length > 0 && (
                <p className={styles.cited}>
                  {HEALTH_WORDS.nutrition.source[locale]}:{" "}
                  {cited.map((source, index) => (
                    <span key={source.identifier}>
                      {index > 0 && ", "}
                      <a href={`#source-${source.identifier}`}>
                        {source.authors.split(",")[0]} {source.year}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
