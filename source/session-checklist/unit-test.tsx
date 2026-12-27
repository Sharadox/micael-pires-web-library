import { act, cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";
import { setSessionRating, setSetDone } from "@sharadox/micael-pires-web-library/health-day-change";
import { SessionChecklist } from "@sharadox/micael-pires-web-library/session-checklist";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const exercises = new Map(PLAN.exercises.map((exercise) => [exercise.identifier, exercise]));
const push = PLAN.program.week[0]!.sessions[0]!;
const [base, deload] = PLAN.program.phases;
const checklist = (phase = base!, session = push) => (
  <SessionChecklist locale="en" date="2026-12-28" session={session} phase={phase} exercises={exercises} />
);

test("every block, each exercise with its drawing, dose and one checkbox per set", async () => {
  await renderWithRecords(checklist());
  expect(screen.getByRole("heading", { name: "Push A" })).toBeTruthy();
  expect(screen.getByText("Warm-Up · Circuit")).toBeTruthy();
  expect(screen.getByRole("img", { name: "Push Up" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Push Up" }).getAttribute("href")).toBe("/en/training/push-up");
  expect(screen.getByText("2 × 8–12 reps · 90 s rest · 2 in reserve")).toBeTruthy();
  expect(screen.getByText("Slow down.")).toBeTruthy();
  expect(screen.getAllByRole("checkbox", { name: /^Set \d$/ })).toHaveLength(3);
  expect(screen.getByRole("progressbar", { name: "Sets Done" }).getAttribute("aria-valuetext")).toBe("0 / 3");
});

test("a phase's dose: fewer sets in the deload, and exercises without sets left out", async () => {
  const withUnused = {
    ...push,
    blocks: [
      ...push.blocks,
      {
        identifier: "extra",
        title: { en: "Extra", pt: "Extra" },
        description: { en: "x", pt: "x" },
        format: "straight" as const,
        items: [
          {
            exercise: "wall-push-up",
            dose: { base: { sets: 0, amount: 0, rest: 0 }, deload: { sets: 0, amount: 0, rest: 0 } },
          },
        ],
      },
      {
        identifier: "unknown",
        title: { en: "Unknown", pt: "Desconhecido" },
        description: { en: "y", pt: "y" },
        format: "straight" as const,
        items: [{ exercise: "not-in-plan", dose: { sets: 1, amount: 5, rest: 0 } }],
      },
    ],
  };
  await renderWithRecords(checklist(deload, withUnused));
  expect(screen.getAllByRole("checkbox", { name: /^Set \d$/ })).toHaveLength(3);
  expect(screen.queryByText("Extra")).toBeNull();
  expect(screen.getByRole("link", { name: "not-in-plan" })).toBeTruthy();
});

test("a tick shows at once with a pending mark, then stays once saved", async () => {
  await renderWithRecords(checklist());
  const first = screen.getAllByRole("checkbox", { name: "Set 1" })[1] as HTMLInputElement;
  act(() => {
    fireEvent.click(first);
  });
  expect(first.checked).toBe(true);
  expect(screen.getByText("Saving…")).toBeTruthy();
  await waitFor(() => expect(screen.queryByText("Saving…")).toBeNull());
  expect((screen.getAllByRole("checkbox", { name: "Set 1" })[1] as HTMLInputElement).checked).toBe(true);
  expect(screen.getByRole("progressbar", { name: "Sets Done" }).getAttribute("aria-valuetext")).toBe("1 / 3");
});

test("a tick that can't be saved goes back, with a notification", async () => {
  await renderWithRecords(checklist(), { failSaving: () => true });
  const first = screen.getAllByRole("checkbox", { name: "Set 1" })[0] as HTMLInputElement;
  act(() => {
    fireEvent.click(first);
  });
  expect(first.checked).toBe(true);
  await waitFor(() => expect(screen.getByText(/couldn't be saved, so it was undone/)).toBeTruthy());
  expect((screen.getAllByRole("checkbox", { name: "Set 1" })[0] as HTMLInputElement).checked).toBe(false);
});

test("amounts, Session Done and effort are kept", async () => {
  await renderWithRecords(checklist());
  fireEvent.change(screen.getByLabelText("Set 2 Amount"), { target: { value: "11" } });
  await waitFor(() => expect((screen.getByLabelText("Set 2 Amount") as HTMLInputElement).value).toBe("11"));
  fireEvent.click(screen.getByRole("checkbox", { name: "Session Done" }));
  await waitFor(() =>
    expect((screen.getByRole("checkbox", { name: "Session Done" }) as HTMLInputElement).checked).toBe(true),
  );
  fireEvent.change(screen.getByLabelText("Effort (1–10)"), { target: { value: "7" } });
  await waitFor(() => expect((screen.getByLabelText("Effort (1–10)") as HTMLInputElement).value).toBe("7"));
});

test("the stop guidance shows from pain 4, not below", async () => {
  const day = setSessionRating(
    setSetDone(emptyHealthDay("2026-12-28"), "push-a", "push-up", 0, true),
    "push-a",
    "pain",
    3,
  );
  await renderWithRecords(checklist(), { days: [day] });
  expect(screen.queryByRole("alert")).toBeNull();
  fireEvent.change(screen.getByLabelText("Pain (0–10)"), { target: { value: "4" } });
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toMatch(/^Stop and Look After It.*physiotherapist/),
  );
});
