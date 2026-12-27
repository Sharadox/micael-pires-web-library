import Link from "next/link";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisCircleBlackBrand as Circle } from "@sharadox/micael-pires-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/circle/black/brand";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisRoundedBlackBrand as Rounded } from "@sharadox/micael-pires-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand";
import { LogotypeLeftToRightLeftToRightSansSerifEmphasisEmphasisSquareBlackBrand as Square } from "@sharadox/micael-pires-brand-web-library/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/square/black/brand";
import { MICAEL_PIRES_SITE } from "@sharadox/micael-pires-web-library/micael-pires-site";
import type { LogoProperties } from "@sharadox/micael-pires-web-library/logo/type";
import styles from "./index.module.scss";

/**
 * The owner's logo, "[icon] Micael Pires", at every Sharadox family site's one logo height (28px): the brand's
 * generated drawing in the corner style chosen (`data-style-corner`, set before the page paints) and in the color
 * style's foreground. Only decoration: the link names it. Every Micael Pires site and application shows it (an
 * application that isn't a product has no lockup of its own).
 *
 * @example
 * <Logo locale="en" />
 */
export function Logo({ locale, href = `/${locale}` }: LogoProperties) {
  return (
    <Link href={href} className={styles.logo} aria-label={MICAEL_PIRES_SITE.name}>
      <Square fill="currentColor" className={styles.square} />
      <Rounded fill="currentColor" className={styles.rounded} />
      <Circle fill="currentColor" className={styles.circle} />
    </Link>
  );
}
