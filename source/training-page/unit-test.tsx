import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { TrainingPage } from "@sharadox/micael-pires-web-library/training-page";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("the week, the phases with the owner's place, the library by category, guidance and sources", async () => {
  await renderWithRecords(<TrainingPage locale="en" plan={PLAN} />, { profile: PROFILE, today: "2026-12-30" });
  const monday = screen.getByRole("heading", { name: "Monday" }).closest("[data-card]") as HTMLElement;
  expect(within(monday).getByText("Push A")).toBeTruthy();
  expect(within(monday).getByText("05:00 · 40 min")).toBeTruthy();
  expect(screen.getAllByText("Rest Day").length).toBe(5);
  expect(screen.getByText("Week 1 of the program: Base.")).toBeTruthy();
  expect(screen.getByText("Weeks 4–4")).toBeTruthy();
  expect(screen.getByText("Lighter Week")).toBeTruthy();
  expect(screen.getAllByText("You Are Here")).toHaveLength(2);
  expect(screen.getByRole("heading", { name: "Push" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Warm-Up" })).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "Agility" })).toBeNull();
  expect(screen.getByRole("heading", { name: "The Pain Rule" })).toBeTruthy();
  expect(within(screen.getByRole("list", { name: "Sources" })).getByRole("link", { name: "A Study" })).toBeTruthy();
});
