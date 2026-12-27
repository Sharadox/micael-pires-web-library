import type { ReactNode } from "react";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface InterfaceFrameProperties {
  locale: HealthLocale;
  children: ReactNode;
}
