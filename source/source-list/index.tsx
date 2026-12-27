import { newTab } from "@sharadox/web-library/navigation/new-tab";
import type { SourceListProperties } from "@sharadox/micael-pires-web-library/source-list/type";
import styles from "./index.module.scss";

/**
 * The studies and guidelines behind the plan: each title linking to where it can be read (in a new tab), its authors,
 * publication and year, and what the plan takes from it.
 *
 * @example
 * <SourceList locale="en" sources={plan.trainingSources} label="Sources" />
 */
export function SourceList({ locale, sources, label }: SourceListProperties) {
  return (
    <ul className={styles.list} aria-label={label}>
      {sources.map((source) => (
        <li key={source.identifier} id={`source-${source.identifier}`}>
          <a href={source.address} {...newTab(source.address)}>
            {source.title}
          </a>
          <p>{[source.authors, source.publication, source.year].filter((part) => part !== undefined).join(" · ")}</p>
          {source.finding && <p>{source.finding[locale]}</p>}
        </li>
      ))}
    </ul>
  );
}
