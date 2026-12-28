import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";

const glideTo = vi.fn();
vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: (top: number) => glideTo(top) }));
let resize: (() => void) | undefined;
const disconnect = vi.fn();
vi.stubGlobal(
  "ResizeObserver",
  class {
    constructor(callback: () => void) {
      resize = callback;
    }
    observe() {}
    disconnect = disconnect;
  },
);

const place = (tops: Record<string, number>) => {
  for (const [id, top] of Object.entries(tops))
    document.getElementById(id)!.getBoundingClientRect = () => ({ top }) as DOMRect;
};
const scroll = (y: number) =>
  act(() => {
    Object.defineProperty(window, "scrollY", { value: y, configurable: true });
    fireEvent.scroll(window);
    vi.advanceTimersToNextFrame();
  });

beforeEach(() => {
  glideTo.mockClear();
  vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "setTimeout", "clearTimeout"] });
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
  Object.defineProperty(document.documentElement, "scrollHeight", { value: 10_000, configurable: true });
  window.history.replaceState(null, "", "/en/training");
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const training = () => (
  <AreaShell locale="en" area="training">
    {["week", "phases", "exercises", "guidance", "sources"].map((id) => (
      <section key={id} id={id}>
        {id}
      </section>
    ))}
  </AreaShell>
);

test("the areas across the top, the area's heading and sentence, and its sections", () => {
  render(training());
  const areas = screen.getByRole("navigation", { name: "Areas" });
  expect(
    within(areas)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href")),
  ).toEqual(["/en", "/en/training", "/en/nutrition", "/en/progress", "/en/finance", "/en/data"]);
  expect(within(areas).getByRole("link", { name: "Training" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Training");
  expect(screen.getByRole("heading", { level: 1 }).nextElementSibling!.textContent).toMatch(/^The whole training plan/);
  const sections = screen.getByRole("navigation", { name: "On This Page" });
  expect(within(sections).getByRole("link", { name: "The Week" }).getAttribute("aria-current")).toBe("true");
});

test("a jump glides and marks; reading further down moves the mark; the bottom marks the last", () => {
  render(training());
  const sections = screen.getByRole("navigation", { name: "On This Page" });
  place({ week: 100, phases: 900, exercises: 1600, guidance: 2400, sources: 3000 });
  fireEvent.click(within(sections).getByRole("link", { name: "Exercises" }));
  expect(glideTo).toHaveBeenCalledWith(1600);
  expect(window.location.hash).toBe("#exercises");
  act(() => resize!());
  expect(glideTo).toHaveBeenCalledTimes(2);
  scroll(10);
  expect(within(sections).getByRole("link", { name: "Exercises" }).getAttribute("aria-current")).toBe("true");
  act(() => {
    fireEvent.wheel(window);
  });
  place({ week: -900, phases: 100, exercises: 900, guidance: 1600, sources: 2400 });
  scroll(1000);
  expect(within(sections).getByRole("link", { name: "Phases" }).getAttribute("aria-current")).toBe("true");
  Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
  scroll(10_000 - 800);
  expect(within(sections).getByRole("link", { name: "Sources" }).getAttribute("aria-current")).toBe("true");
  fireEvent.click(within(sections).getByRole("link", { name: "Guidance" }), { ctrlKey: true });
  expect(glideTo).toHaveBeenCalledTimes(2);
  fireEvent.click(within(sections).getByRole("link", { name: "The Week" }));
  act(() => vi.advanceTimersByTime(3000));
  expect(disconnect).toHaveBeenCalled();
});

test("opens at the section in the address; a missing section is only marked", () => {
  window.history.replaceState(null, "", "/en/training#phases");
  const into = vi.fn();
  HTMLElement.prototype.scrollIntoView = into;
  render(training());
  expect(into).toHaveBeenCalled();
  place({ week: 2000, phases: 2100, exercises: 2200, guidance: 2300, sources: 2400 });
  scroll(5);
  const sections = screen.getByRole("navigation", { name: "On This Page" });
  expect(within(sections).getByRole("link", { name: "The Week" }).getAttribute("aria-current")).toBe("true");
  document.getElementById("guidance")!.remove();
  fireEvent.click(within(sections).getByRole("link", { name: "Guidance" }));
  expect(window.location.hash).toBe("#guidance");
  act(() => resize!());
  expect(glideTo).not.toHaveBeenCalled();
  for (const id of ["week", "phases", "exercises", "sources"]) document.getElementById(id)!.remove();
  act(() => vi.advanceTimersByTime(3000));
  scroll(50);
  expect(within(sections).getByRole("link", { name: "Guidance" }).getAttribute("aria-current")).toBe("true");
});

test("a thing's page: its own heading and sections, or none", () => {
  const view = render(
    <AreaShell
      locale="pt"
      area="nutrition"
      heading={{ title: "Papas", description: "De aveia.", before: <a href="/pt/nutrition">Nutrição</a> }}
      sections={[]}
    >
      <p>Receita</p>
    </AreaShell>,
  );
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Papas");
  expect(screen.getByText("De aveia.")).toBeTruthy();
  expect(screen.queryByRole("navigation", { name: "Nesta Página" })).toBeNull();
  view.rerender(
    <AreaShell
      locale="pt"
      area="nutrition"
      sections={[
        { id: "a", title: "A" },
        { id: "b", title: "B" },
      ]}
    >
      <section id="a" />
      <section id="b" />
    </AreaShell>,
  );
  expect(within(screen.getByRole("navigation", { name: "Nesta Página" })).getAllByRole("link")).toHaveLength(2);
});
