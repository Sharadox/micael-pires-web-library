import { PageFrame } from "@sharadox/sharadox-web-library/component/page-frame";
import { CORNER_STYLES } from "@sharadox/sharadox-web-library/content/style";
import { Logo } from "@sharadox/micael-pires-web-library/logo";
import { MICAEL_PIRES_SITE } from "@sharadox/micael-pires-web-library/micael-pires-site";
import type { FrameProperties } from "@sharadox/micael-pires-web-library/frame/type";

/**
 * Everything around a page of a Micael Pires site or application: Sharadox's bar and footer (sharadox-web-library's
 * PageFrame, the same on every Sharadox family site) with the owner's logo, no section links, the color and corner
 * styles, the language switch, the legal row, the cookie panel (listing the site's own `storage`) and "Website by Sharadox". micaelpires.com's own copy
 * of this frame goes once it uses this one (duplication is a bug).
 *
 * @example
 * <Frame locale="en" path="/training" home="https://micaelpires.com/en"><TrainingPage … /></Frame>
 */
export function Frame({ locale, path = "", home, action = null, storage, children }: FrameProperties) {
  const logo = <Logo locale={locale} href={home} />;
  return (
    <PageFrame
      locale={locale}
      path={path}
      {...(storage ? { storage } : {})}
      navigation={{ logo, links: [], action, styles: CORNER_STYLES }}
      footer={{
        brand: {
          name: MICAEL_PIRES_SITE.name,
          logo,
          email: MICAEL_PIRES_SITE.email,
          founded: MICAEL_PIRES_SITE.founded,
          socialLabel: { en: MICAEL_PIRES_SITE.elsewhere.en, pt: MICAEL_PIRES_SITE.elsewhere.pt },
        },
        sections: false,
        license: false,
        credit: true,
        styles: CORNER_STYLES,
      }}
    >
      {children}
    </PageFrame>
  );
}
