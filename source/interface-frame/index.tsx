import { InterfaceTheme } from "@sharadox/interface-web-library/interface-theme";
import { ToastProvider } from "@sharadox/interface-web-library/toast";
import { INTERFACE_THEME } from "@sharadox/sharadox-web-library/content/interface-theme";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { InterfaceFrameProperties } from "@sharadox/micael-pires-web-library/interface-frame/type";

/**
 * What an application of Micael Pires puts around everything: the interface pieces in Sharadox's look
 * (`INTERFACE_THEME`) and the notifications, at the top right below the bar. Put it in the root layout, so open
 * notifications survive moving between areas.
 *
 * @example
 * <body><InterfaceFrame locale="en">{children}</InterfaceFrame></body>
 */
export function InterfaceFrame({ locale, children }: InterfaceFrameProperties) {
  return (
    <InterfaceTheme theme={INTERFACE_THEME}>
      <ToastProvider label={HEALTH_WORDS.site.notifications[locale]} dismissLabel={HEALTH_WORDS.site.dismiss[locale]}>
        {children}
      </ToastProvider>
    </InterfaceTheme>
  );
}
