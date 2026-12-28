"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { glideTo } from "@sharadox/scroll-web-library/glide";
import { HEALTH_AREAS, healthArea } from "@sharadox/micael-pires-web-library/health-area";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import type { AreaShellProperties } from "@sharadox/micael-pires-web-library/area-shell/type";
import styles from "./index.module.scss";

/** How long a jump holds its section in place while the page above it is still filling in. */
const HOLD_MILLISECONDS = 2_500;
/** The section being read is the last one whose top has passed this share of the screen's height. */
const READING_LINE = 0.3;

/** A click the browser should handle itself (a new tab or window). */
const ownClick = (event: MouseEvent) => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

/** Where the page must be for a section to sit at the top, under the bar (its scroll margin). */
const topOf = (element: HTMLElement) =>
  element.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(element).scrollMarginTop) || 0);

/**
 * The application's areas across the top (Today, Training, Nutrition, Progress, Finance, Data) and the open area as one page:
 * its heading, the sentence saying what it is for, and its sections, with a side menu (sticky beside them; across,
 * on phones) that glides to each, even in the middle of another glide, and marks the one being read as the page
 * scrolls. The same as account-web-library's AccountShell, for an application's own areas.
 *
 * @example
 * <AreaShell locale="en" area="training"><TrainingSections … /></AreaShell>
 */
export function AreaShell({ locale, area, heading, sections: given, children }: AreaShellProperties) {
  const open = healthArea(area);
  const sections = given ?? open.sections.map((section) => ({ id: section.id, title: section.title[locale] }));
  const shown = sections.length > 1 ? sections : [];
  const [current, setCurrent] = useState<string | undefined>(shown[0]?.id);
  const keys = shown.map((section) => section.id).join(" ");
  const content = useRef<HTMLDivElement>(null);
  const release = useRef<() => void>(() => {});
  const holding = useRef(false);
  useEffect(() => () => release.current(), []);

  useEffect(() => {
    const list = keys ? keys.split(" ") : [];
    if (list.length === 0) return;
    const hash = window.location.hash.slice(1);
    if (list.includes(hash)) document.getElementById(hash)?.scrollIntoView({ block: "start" });
    let frame = 0;
    const read = () => {
      frame = 0;
      if (holding.current) return;
      const elements = list.map((id) => document.getElementById(id)).filter((element) => element !== null);
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = elements.filter(
        (element) => element.getBoundingClientRect().top <= window.innerHeight * READING_LINE,
      );
      const reading = bottom && window.scrollY > 0 ? elements.at(-1) : (passed.at(-1) ?? elements[0]);
      if (reading) setCurrent(reading.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    frame = requestAnimationFrame(read);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [keys]);

  const hold = (id: string) => {
    release.current();
    holding.current = true;
    const observer = new ResizeObserver(() => {
      const element = document.getElementById(id);
      if (element) glideTo(topOf(element));
    });
    observer.observe(content.current!);
    const stop = () => {
      holding.current = false;
      observer.disconnect();
      clearTimeout(timer);
      for (const event of ["wheel", "touchstart", "keydown"]) window.removeEventListener(event, stop);
    };
    const timer = setTimeout(stop, HOLD_MILLISECONDS);
    for (const event of ["wheel", "touchstart", "keydown"]) window.addEventListener(event, stop, { passive: true });
    release.current = stop;
  };

  const jump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (ownClick(event)) return;
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) glideTo(topOf(element));
    window.history.replaceState(null, "", `#${id}`);
    setCurrent(id);
    hold(id);
  };

  return (
    <div className={styles.shell}>
      <nav className={styles.areas} aria-label={HEALTH_WORDS.site.areas[locale]}>
        <ul>
          {HEALTH_AREAS.map((item) => (
            <li key={item.key}>
              <Link href={`/${locale}${item.path}`} aria-current={item.key === area ? "page" : undefined}>
                {item.title[locale]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.body} data-sections={shown.length > 0 || undefined}>
        {shown.length > 0 && (
          <nav className={styles.sections} aria-label={HEALTH_WORDS.site.sections[locale]}>
            <ul>
              {shown.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={section.id === current ? "true" : undefined}
                    onClick={(event) => jump(event, section.id)}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div ref={content} className={styles.content}>
          <header className={styles.heading}>
            {heading?.before}
            <h1>{heading?.title ?? open.title[locale]}</h1>
            <p>{heading?.description ?? open.description[locale]}</p>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
