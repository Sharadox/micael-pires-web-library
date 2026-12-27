import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { HabitChecklist } from "@sharadox/micael-pires-web-library/habit-checklist";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("one checkbox per habit, with its time and why; a tick is kept", async () => {
  await renderWithRecords(<HabitChecklist locale="en" date="2026-12-28" habits={PLAN.mealPlan.habits} />);
  expect(screen.getByText("As prescribed.")).toBeTruthy();
  const water = screen.getByRole("checkbox", { name: "Water" }) as HTMLInputElement;
  fireEvent.click(screen.getByRole("checkbox", { name: "Vitamin B12 · 06:30" }));
  expect(screen.getByText("Saving…")).toBeTruthy();
  await waitFor(() => expect(screen.queryByText("Saving…")).toBeNull());
  expect((screen.getByRole("checkbox", { name: "Vitamin B12 · 06:30" }) as HTMLInputElement).checked).toBe(true);
  expect(water.checked).toBe(false);
});
